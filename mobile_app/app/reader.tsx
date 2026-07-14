import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AccessibilityInfo,
  ActivityIndicator,
  Animated,
  Easing,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'

import { BodyText } from '@/components/ui/BodyText'
import { Heading } from '@/components/ui/Heading'
import { Screen } from '@/components/ui/Screen'
import { getBookById, lastFallbackReason, type ContentSource } from '@/repositories/bookRepository'
import { useChapterAudio } from '@/hooks/useChapterAudio'
import { useStableSoundState } from '@/hooks/useStableSoundState'
import { useSceneManager } from '@/hooks/useSceneManager'
import { useSceneAudio } from '@/hooks/useSceneAudio'
import { useReaderStore, selectProgress } from '@/store/readerSlice'
import { MOOD_PRESETS, getEffectiveVolume, normalizeMood, clampIntensity, type Mood, type Intensity } from '@/lib/mood'
import { resolveScene, type SceneDescriptor } from '@/lib/sceneManager'
import type { Book, Paragraph } from '@/types'
import { colors, radius, spacing } from '@/theme/tokens'

function formatTime(ms: number): string {
  const s = Math.floor(ms / 1000)
  return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`
}

function formatAudioTime(posMs: number, durMs: number): string {
  return `${formatTime(posMs)} / ${formatTime(durMs)}`
}

export default function ReaderScreen() {
  const { bookId } = useLocalSearchParams<{ bookId: string }>()
  const [book, setBook] = useState<Book | null>(null)
  const [contentSource, setContentSource] = useState<ContentSource | null>(null)
  const [showChapterList, setShowChapterList] = useState(false)
  const reduceLoad = useReaderStore((s) => s.reduceLoad)
  const scrollRef = useRef<ScrollView>(null)
  const chapterTops = useRef<number[]>([])
  const paragraphRelativeTops = useRef<number[]>([])
  const contentHeight = useRef(0)
  const layoutHeight = useRef(0)
  const hasRestored = useRef(false)
  const audioBarWidth = useRef(0)

  const { currentChapterIndex, scrollProgress } = useReaderStore(selectProgress)
  const hasHydrated = useReaderStore((s) => s.hasHydrated)
  const setScrollProgress = useReaderStore((s) => s.setScrollProgress)
  const setCurrentChapter = useReaderStore((s) => s.setCurrentChapter)

  const currentChapter = book?.chapters[currentChapterIndex]
  const currentChapterId = currentChapter?.id

  // Paragraph-level signal: which paragraph is currently in the reader's primary view.
  const [currentParagraphId, setCurrentParagraphId] = useState<string | null>(null)

  // Flat ordered list of all paragraphs across chapters, with their chapter index.
  // Drives the scroll-based paragraph detection in handleScroll.
  const allParagraphsMeta = useMemo(
    () => book?.chapters.flatMap((c, ci) => c.paragraphs.map((p) => ({ id: p.id, chapterIndex: ci }))) ?? [],
    [book],
  )

  // Starting global paragraph index for each chapter — lets the render loop
  // compute a global paragraph index from (chapterIndex, paragraphIndex) in O(1).
  const chapterParagraphOffsets = useMemo(() => {
    let offset = 0
    return book?.chapters.map((c) => { const start = offset; offset += c.paragraphs.length; return start }) ?? []
  }, [book])

  // Fast id → Paragraph lookup. Rebuilt once when book loads.
  const paragraphById = useMemo(() => {
    const map = new Map<string, Paragraph>()
    for (const chapter of book?.chapters ?? []) {
      for (const p of chapter.paragraphs) map.set(p.id, p)
    }
    return map
  }, [book])

  // Current paragraph resolved from the scroll signal.
  // Carries mood + intensity — the semantic inputs for a future soundState layer.
  const currentParagraph = currentParagraphId ? (paragraphById.get(currentParagraphId) ?? null) : null

  // Canonical runtime semantic signal for the text-reactive sound system.
  // Derived deterministically from pre-annotated paragraph data + scroll position.
  // null when no paragraph is in view yet. Scene manager will subscribe to this.
  const soundState = useMemo((): { mood: Mood; intensity: Intensity } | null =>
    currentParagraph
      ? { mood: normalizeMood(currentParagraph.mood), intensity: clampIntensity(currentParagraph.intensity) }
      : null,
  [currentParagraph])

  // Stabilized signal: filters single-paragraph mood anomalies before the scene
  // manager consumes it. Annotated transitions bypass the threshold immediately;
  // unmarked paragraphs require 2 consecutive same-mood hits to commit.
  const stableSoundState = useStableSoundState(soundState, currentParagraph?.isTransition)

  const savedAudioPosition = currentChapterId
    ? useReaderStore.getState().getAudioPosition(currentChapterId)
    : 0

  // Reactive read of user override for the current chapter (Auto when undefined).
  const moodOverrideRaw = useReaderStore((s) => {
    if (!s.activeBookId || !currentChapterId) return undefined
    return s.bookProgress[s.activeBookId]?.audioMoodOverride?.[currentChapterId]
  })
  const moodOverride: Mood | undefined =
    moodOverrideRaw && moodOverrideRaw in MOOD_PRESETS
      ? (moodOverrideRaw as Mood)
      : undefined

  // Effective mood: user override beats stable paragraph-level signal.
  // stableSoundState is the authoritative runtime semantic source.
  const effectiveMood: Mood | undefined = moodOverride ?? stableSoundState?.mood
  const effectivePreset = effectiveMood ? MOOD_PRESETS[effectiveMood] : MOOD_PRESETS['calm']
  const isMoodVisible = effectiveMood !== undefined

  // Live scene descriptor — the single control surface for all audio decisions.
  const sceneDescriptor = useMemo((): SceneDescriptor =>
    resolveScene({
      mood: effectiveMood ?? null,
      intensity: stableSoundState?.intensity ?? 1,
      reduceLoad,
      pacing: currentParagraph?.pacing,
    }),
  [effectiveMood, stableSoundState?.intensity, reduceLoad, currentParagraph?.pacing])

  // Scene lifecycle: detects key changes, manages transition window.
  // activeKey lags descriptor.key during a transition — represents what is committed.
  // transition is non-null during the crossfade window; null when settled.
  const { activeKey: sceneKey, transition: sceneTransition } = useSceneManager(sceneDescriptor)

  // Scene audio: autonomous crossfade layer driven by committed mood and transition timing.
  // Runs independently of chapter audio — two separate playback channels.
  const { state: sceneAudioState } = useSceneAudio(sceneDescriptor.mood, sceneDescriptor.transitionMs)

  // Audio params derived from sceneDescriptor — the scene pipeline is the authority.
  // Asset selection: prefer pre-filtered reduced asset when scene calls for it.
  const hasReducedAsset = sceneDescriptor.reduceLoad && !!currentChapter?.audioReducedUrl
  const activeAudioUrl = hasReducedAsset
    ? currentChapter!.audioReducedUrl
    : currentChapter?.audioUrl

  const audio = useChapterAudio(activeAudioUrl, {
    initialPositionMs: savedAudioPosition,
    onPositionSave: (positionMs) => {
      if (currentChapterId) {
        useReaderStore.getState().setAudioPosition(currentChapterId, positionMs)
      }
    },
    // Volume: scene mood × intensity. All multipliers currently 1.0 (Stable-Volume Principle).
    volume: sceneDescriptor.mood ? getEffectiveVolume(sceneDescriptor.mood, sceneDescriptor.intensity) : undefined,
    // Rate proxy: only when scene calls for reduced load and no dedicated asset exists yet.
    rate: sceneDescriptor.reduceLoad && !hasReducedAsset ? 0.82 : 1.0,
    // Ease rate changes over the scene transition window on the proxy path.
    // Undefined when a reduced asset exists (URL switch handles the change instead).
    rateTransitionMs: !hasReducedAsset ? sceneTransition?.transitionMs : undefined,
  })

  // ── Reduce Motion respect ──
  // Skip the pulse entirely when the system has Reduce Motion enabled.
  // The chip stays static; the mood label still communicates state.
  const [reduceMotion, setReduceMotion] = useState(false)
  useEffect(() => {
    let mounted = true
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduceMotion(enabled)
    })
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion)
    return () => {
      mounted = false
      sub.remove()
    }
  }, [])

  // ── Mood pulse: one-shot heartbeat on transition to 'playing' ──
  // Confirms quietly that mood-informed audio has actually started.
  const moodPulse = useRef(new Animated.Value(0)).current
  const prevAudioState = useRef(audio.state)
  useEffect(() => {
    if (
      audio.state === 'playing' &&
      prevAudioState.current !== 'playing' &&
      isMoodVisible &&
      !reduceMotion
    ) {
      moodPulse.setValue(0)
      Animated.sequence([
        Animated.timing(moodPulse, {
          toValue: 1,
          duration: 240,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(moodPulse, {
          toValue: 0,
          duration: 1000,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start()
    }
    prevAudioState.current = audio.state
  }, [audio.state, isMoodVisible, moodPulse, reduceMotion])

  const moodDotScale = moodPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.6],
  })
  const moodRingOpacity = moodPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.6],
  })

  useEffect(() => {
    if (!bookId) return
    useReaderStore.getState().openBook(bookId)
    getBookById(bookId).then((result) => {
      setBook(result.book ?? null)
      setContentSource(result.source)
    })
    return () => { useReaderStore.getState().closeBook() }
  }, [bookId])

  const restoreScroll = useCallback(() => {
    if (hasRestored.current) return
    if (!hasHydrated || !book) return
    if (contentHeight.current === 0 || layoutHeight.current === 0) return

    const progress = selectProgress(useReaderStore.getState()).scrollProgress
    if (progress > 0) {
      const scrollable = contentHeight.current - layoutHeight.current
      if (scrollable > 0) {
        scrollRef.current?.scrollTo({ y: progress * scrollable, animated: false })
      }
    }
    hasRestored.current = true
  }, [hasHydrated, book])

  useEffect(() => {
    restoreScroll()
  }, [restoreScroll])

  const handleContentSizeChange = useCallback(
    (_w: number, h: number) => {
      contentHeight.current = h
      restoreScroll()
    },
    [restoreScroll],
  )

  const handleScrollViewLayout = useCallback(
    (e: LayoutChangeEvent) => {
      layoutHeight.current = e.nativeEvent.layout.height
      restoreScroll()
    },
    [restoreScroll],
  )

  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent
      const scrollable = contentSize.height - layoutMeasurement.height
      if (scrollable > 0) {
        setScrollProgress(Math.min(contentOffset.y / scrollable, 1))
      }

      const y = contentOffset.y

      // Chapter tracking: last chapter whose top is within 30% of viewport above scroll offset.
      const tops = chapterTops.current
      let chapter = 0
      for (let i = tops.length - 1; i >= 0; i--) {
        if (y >= tops[i] - layoutMeasurement.height * 0.3) {
          chapter = i
          break
        }
      }
      setCurrentChapter(chapter)

      // Paragraph tracking: last paragraph whose absolute top is within the upper
      // 40% of the visible viewport. Absolute top = chapterTop + paragraphRelativeTop.
      const meta = allParagraphsMeta
      const relTops = paragraphRelativeTops.current
      let pIdx = 0
      for (let i = meta.length - 1; i >= 0; i--) {
        const absTop = (chapterTops.current[meta[i].chapterIndex] ?? 0) + (relTops[i] ?? 0)
        if (y + layoutMeasurement.height * 0.4 >= absTop) {
          pIdx = i
          break
        }
      }
      const nextParagraphId = meta[pIdx]?.id ?? null
      setCurrentParagraphId((prev) => (prev === nextParagraphId ? prev : nextParagraphId))
    },
    [setScrollProgress, setCurrentChapter, allParagraphsMeta, setCurrentParagraphId],
  )

  const handleChapterLayout = useCallback(
    (index: number) => (e: LayoutChangeEvent) => {
      chapterTops.current[index] = e.nativeEvent.layout.y
    },
    [],
  )

  const handleParagraphLayout = useCallback(
    (globalIndex: number) => (e: LayoutChangeEvent) => {
      paragraphRelativeTops.current[globalIndex] = e.nativeEvent.layout.y
    },
    [],
  )

  const scrollToChapter = useCallback(
    (index: number) => {
      const y = chapterTops.current[index]
      if (y != null) {
        scrollRef.current?.scrollTo({ y, animated: true })
      }
    },
    [],
  )

  if (!book) {
    return (
      <Screen>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={colors.olive} />
        </View>
      </Screen>
    )
  }

  const progressPercent = Math.round(scrollProgress * 100)

  return (
    <Screen>
      <View style={{ flex: 1 }}>
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: spacing.sm,
          }}
        >
          <BodyText variant="label" style={{ color: colors.accentWarm }}>
            {book.title}
          </BodyText>

          <BodyText
            variant="meta"
            style={{ color: colors.textMuted }}
            onPress={() => router.back()}
          >
            Close
          </BodyText>
        </View>

        {/* Progress bar */}
        <View
          style={{
            height: 2,
            backgroundColor: colors.surfaceMuted,
            borderRadius: 1,
            marginBottom: spacing.xs,
          }}
        >
          <View
            style={{
              height: 2,
              width: `${progressPercent}%`,
              backgroundColor: colors.olive,
              borderRadius: 1,
            }}
          />
        </View>

        {/* Chapter + progress meta */}
        <Pressable
          onPress={() => setShowChapterList((v) => !v)}
          style={{
            gap: spacing.xs,
            marginBottom: showChapterList ? spacing.sm : spacing.xxl,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
            }}
          >
            <Heading
              variant="title"
              style={{
                flex: 1,
                fontSize: 20,
                lineHeight: 28,
                marginRight: spacing.sm,
              }}
            >
              {currentChapter?.title}
            </Heading>
            <BodyText
              variant="meta"
              style={{ color: colors.textMuted, marginTop: 5 }}
            >
              {showChapterList ? '▴' : '▾'}
            </BodyText>
          </View>
          <BodyText variant="meta" style={{ color: colors.textMuted }}>
            {progressPercent}%
          </BodyText>
        </Pressable>

        {/* Chapter list */}
        {showChapterList && (
          <View
            style={{
              backgroundColor: colors.surfaceSoft,
              borderRadius: radius.md,
              padding: spacing.md,
              marginBottom: spacing.xxl,
            }}
          >
            {book.chapters.map((ch, i) => (
              <Pressable
                key={ch.id}
                onPress={() => {
                  setShowChapterList(false)
                  scrollToChapter(i)
                }}
                style={{
                  paddingVertical: spacing.sm,
                  paddingHorizontal: spacing.md,
                  backgroundColor: i === currentChapterIndex ? colors.surfaceMuted : undefined,
                  borderRadius: radius.sm,
                }}
              >
                <BodyText
                  variant="meta"
                  style={{
                    color: i === currentChapterIndex ? colors.textPrimary : colors.textSecondary,
                  }}
                >
                  {ch.title}
                </BodyText>
              </Pressable>
            ))}
          </View>
        )}

        {/* Chapter audio */}
        {activeAudioUrl && audio.state !== 'error' && (
          <Pressable
            onPress={audio.state === 'playing' ? audio.pause : audio.play}
            disabled={audio.state === 'loading'}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: colors.surfaceSoft,
              borderRadius: radius.md,
              padding: spacing.md,
              marginBottom: spacing.lg,
              gap: spacing.md,
              opacity: audio.state === 'loading' ? 0.6 : 1,
            }}
          >
            <BodyText
              style={{
                fontSize: 18,
                color: colors.olive,
              }}
            >
              {audio.state === 'playing' ? '⏸' : '▶'}
            </BodyText>

            {isMoodVisible && (
              <Pressable
                onPress={() => {
                  if (!currentChapterId) return
                  // Cycle: Auto → Calm → Focused → Reflective → Deep → Auto
                  const order: (Mood | undefined)[] = [undefined, 'calm', 'focused', 'reflective', 'deep']
                  const currentIdx = order.indexOf(moodOverride)
                  const next = order[(currentIdx + 1) % order.length]
                  useReaderStore.getState().setAudioMoodOverride(currentChapterId, next)
                }}
                hitSlop={6}
                style={({ pressed }) => ({
                  position: 'relative',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  paddingHorizontal: spacing.sm,
                  paddingVertical: 4,
                  borderRadius: radius.pill,
                  backgroundColor: colors.surfaceMuted,
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                {/* Pulse ring — fades in/out once when playback starts. */}
                <Animated.View
                  pointerEvents="none"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    borderRadius: radius.pill,
                    borderWidth: 1,
                    borderColor: effectivePreset.accentColor,
                    opacity: moodRingOpacity,
                  }}
                />
                <Animated.View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: effectivePreset.accentColor,
                    transform: [{ scale: moodDotScale }],
                  }}
                />
                {/* AUTO tag — only when no override. Editorial small-caps style. */}
                {!moodOverride && (
                  <BodyText
                    variant="meta"
                    style={{
                      fontSize: 9,
                      color: colors.textMuted,
                      letterSpacing: 1.4,
                      fontWeight: '600',
                    }}
                  >
                    AUTO
                  </BodyText>
                )}
                <BodyText
                  variant="meta"
                  style={{
                    fontSize: 11,
                    color: colors.textSecondary,
                    letterSpacing: 0.5,
                    // Italic = user override. Upright with AUTO tag = derived.
                    fontStyle: moodOverride ? 'italic' : 'normal',
                  }}
                >
                  {effectivePreset.label}
                </BodyText>
              </Pressable>
            )}

            {/* Progress bar — tap to seek. Larger touch surface via vertical padding. */}
            <Pressable
              style={{ flex: 1, justifyContent: 'center', paddingVertical: 10 }}
              hitSlop={{ top: 4, bottom: 4 }}
              disabled={audio.durationMs === 0 || audio.state === 'loading'}
              onLayout={(e) => {
                audioBarWidth.current = e.nativeEvent.layout.width
              }}
              onPress={(e) => {
                const w = audioBarWidth.current
                if (w <= 0 || audio.durationMs === 0) return
                const ratio = Math.max(0, Math.min(1, e.nativeEvent.locationX / w))
                audio.seek(ratio * audio.durationMs)
              }}
            >
              {({ pressed }) => (
                <View
                  style={{
                    height: 2,
                    backgroundColor: colors.surfaceMuted,
                    borderRadius: 1,
                    opacity: pressed ? 0.7 : 1,
                  }}
                >
                  <View
                    style={{
                      height: 2,
                      width: `${audio.durationMs > 0 ? Math.round((audio.positionMs / audio.durationMs) * 100) : 0}%`,
                      backgroundColor: isMoodVisible ? effectivePreset.accentColor : colors.olive,
                      borderRadius: 1,
                    }}
                  />
                </View>
              )}
            </Pressable>

            <BodyText variant="meta" style={{ color: colors.textMuted }}>
              {audio.state === 'loading'
                ? '...'
                : audio.durationMs > 0
                  ? formatAudioTime(audio.positionMs, audio.durationMs)
                  : audio.positionMs > 0
                    ? `${formatTime(audio.positionMs)} saved`
                    : '—'}
            </BodyText>

            <Pressable
              onPress={() => useReaderStore.getState().setReduceLoad(!reduceLoad)}
              hitSlop={8}
              style={{
                paddingHorizontal: spacing.sm,
                paddingVertical: 3,
                borderRadius: radius.pill,
                backgroundColor: reduceLoad ? colors.oliveSoft : 'transparent',
              }}
            >
              <BodyText
                variant="meta"
                style={{ fontSize: 12, color: reduceLoad ? colors.olive : colors.textMuted }}
              >
                ≋
              </BodyText>
            </Pressable>

            {(audio.state === 'playing' || audio.state === 'paused') && (
              <Pressable onPress={audio.stop} hitSlop={8}>
                <BodyText style={{ fontSize: 14, color: colors.textMuted }}>✕</BodyText>
              </Pressable>
            )}
          </Pressable>
        )}

        {/* Content */}
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={handleScroll}
          onContentSizeChange={handleContentSizeChange}
          onLayout={handleScrollViewLayout}
          contentContainerStyle={{ paddingBottom: spacing.hero }}
        >
          {book.chapters.map((chapter, index) => {
            const isFirst = index === 0
            const isLast = index === book.chapters.length - 1
            return (
              <View
                key={chapter.id}
                onLayout={handleChapterLayout(index)}
                style={{ marginBottom: spacing.hero }}
              >
                <Heading
                  variant="headline"
                  style={{
                    marginBottom: spacing.xxxl,
                    maxWidth: '88%',
                  }}
                >
                  {chapter.title}
                </Heading>

                {chapter.paragraphs.map((paragraph, pIdx) => (
                  <View
                    key={paragraph.id}
                    onLayout={handleParagraphLayout(chapterParagraphOffsets[index] + pIdx)}
                  >
                    <BodyText
                      style={{
                        marginBottom: spacing.xxl,
                        lineHeight: 30,
                        color: colors.textPrimary,
                      }}
                    >
                      {paragraph.text}
                    </BodyText>
                  </View>
                ))}

                {/* Chapter nav */}
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: isFirst ? 'flex-end' : 'space-between',
                    paddingTop: spacing.lg,
                  }}
                >
                  {!isFirst && (
                    <Pressable onPress={() => scrollToChapter(index - 1)}>
                      <BodyText variant="meta" style={{ color: colors.olive }}>
                        ← {book.chapters[index - 1].title}
                      </BodyText>
                    </Pressable>
                  )}
                  {!isLast && (
                    <Pressable onPress={() => scrollToChapter(index + 1)}>
                      <BodyText variant="meta" style={{ color: colors.olive }}>
                        {book.chapters[index + 1].title} →
                      </BodyText>
                    </Pressable>
                  )}
                </View>
              </View>
            )
          })}
        </ScrollView>

        {/* DEV ONLY — runtime annotation chain inspector. Remove before shipping. */}
        {__DEV__ && (
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              backgroundColor: 'rgba(0,0,0,0.85)',
              padding: 10,
            }}
          >
            <Text
              style={{
                color: contentSource === 'mock' ? '#f66' : '#4f4',
                fontSize: 10,
                lineHeight: 15,
                fontFamily: 'monospace',
              }}
            >
              {[
                contentSource === 'mock'
                  ? `⚠ SOURCE     MOCK — scene signal is flat`
                  : `source       ${contentSource ?? 'loading…'}`,
                ...(lastFallbackReason ? [`⚠ reason     ${lastFallbackReason}`] : []),
                `─────────────────────────────`,
                `¶ id         ${currentParagraph?.id ?? '—'}`,
                `¶ mood       ${currentParagraph?.mood ?? '—'}`,
                `¶ intensity  ${currentParagraph?.intensity ?? '—'}`,
                `¶ pacing     ${currentParagraph?.pacing ?? '—'}`,
                `¶ isTrans    ${currentParagraph?.isTransition ?? '—'}`,
                `─────────────────────────────`,
                `sound        ${soundState ? `${soundState.mood} / ${soundState.intensity}` : 'null'}`,
                `stable       ${stableSoundState ? `${stableSoundState.mood} / ${stableSoundState.intensity}` : 'null'}`,
                `─────────────────────────────`,
                `scene.key    ${sceneDescriptor.key}`,
                `scene.tMs    ${sceneDescriptor.transitionMs}`,
                `transition   ${sceneTransition ? `${sceneTransition.from} → ${sceneTransition.to} (${sceneTransition.transitionMs}ms)` : 'null'}`,
                `─────────────────────────────`,
                `reduceLoad   ${reduceLoad}`,
                `sceneAudio   ${sceneAudioState}`,
                `audioUrl     ${currentChapter?.audioUrl ? '✓' : '✗'}`,
                `audioReduced ${currentChapter?.audioReducedUrl ? '✓' : '✗'}`,
              ].join('\n')}
            </Text>
          </View>
        )}
      </View>
    </Screen>
  )
}

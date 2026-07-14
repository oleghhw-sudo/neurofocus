import { useEffect, useState } from 'react'
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native'
import { router } from 'expo-router'

import { BodyText } from '@/components/ui/BodyText'
import { Heading } from '@/components/ui/Heading'
import { Screen } from '@/components/ui/Screen'
import { SurfaceCard } from '@/components/ui/SurfaceCard'
import { getBooks, type ContentSource } from '@/repositories/bookRepository'
import { useReaderStore } from '@/store/readerSlice'
import type { Book } from '@/types'
import { colors, spacing, radius } from '@/theme/tokens'

// ─── helpers ─────────────────────────────────────────────────────────────────

function readLength(chapterCount: number): string {
  if (chapterCount <= 4) return 'Brief'
  if (chapterCount <= 12) return 'Standard'
  return 'Extended'
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days}d ago`
  return `${Math.floor(days / 7)}w ago`
}

function formatReadingTime(seconds: number): string {
  if (seconds < 60) return '< 1 min'
  const mins = Math.floor(seconds / 60)
  if (mins < 60) return `${mins} min`
  const hours = Math.floor(mins / 60)
  const rem = mins % 60
  return rem > 0 ? `${hours}h ${rem}m` : `${hours}h`
}

// ─── sub-components ───────────────────────────────────────────────────────────

function ProgressBar({ progress, height = 3 }: { progress: number; height?: number }) {
  return (
    <View
      style={{
        height,
        backgroundColor: colors.surfaceMuted,
        borderRadius: 999,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          height: '100%',
          width: `${Math.min(100, Math.round(progress * 100))}%`,
          backgroundColor: colors.olive,
          borderRadius: 999,
        }}
      />
    </View>
  )
}


function SectionHeader({
  label,
  count,
}: {
  label: string
  count?: number
}) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginBottom: spacing.md,
      }}
    >
      <BodyText variant="label" style={{ color: colors.olive }}>
        {label}
      </BodyText>
      {count !== undefined && (
        <BodyText variant="label" style={{ color: colors.textMuted, letterSpacing: 0.8 }}>
          {count}
        </BodyText>
      )}
    </View>
  )
}

// ─── screen ───────────────────────────────────────────────────────────────────

export default function LibraryScreen() {
  const [books, setBooks] = useState<Book[]>([])
  const [source, setSource] = useState<ContentSource | null>(null)
  const [loading, setLoading] = useState(true)
  const bookProgress = useReaderStore((s) => s.bookProgress)
  const bookStats = useReaderStore((s) => s.bookStats)

  useEffect(() => {
    getBooks().then((result) => {
      setBooks(result.books)
      setSource(result.source)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <Screen>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={colors.olive} />
        </View>
      </Screen>
    )
  }

  const inProgress = books.filter((b) => (bookProgress[b.id]?.scrollProgress ?? 0) > 0)
  const unread = books.filter((b) => !bookProgress[b.id] || bookProgress[b.id].scrollProgress === 0)

  const sortedInProgress = [...inProgress].sort((a, b) => {
    const aTime = bookStats[a.id]?.lastOpenedAt ?? ''
    const bTime = bookStats[b.id]?.lastOpenedAt ?? ''
    return bTime.localeCompare(aTime)
  })

  const featuredBook = sortedInProgress[0] ?? null
  const otherInProgress = sortedInProgress.slice(1)

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: spacing.xxxl }}
      >
        <BodyText
          variant="label"
          style={{ color: colors.accentWarm, marginBottom: spacing.lg }}
        >
          Library
        </BodyText>

        <Heading
          variant="display"
          style={{
            marginBottom: spacing.xxxl,
            maxWidth: '84%',
            fontSize: 34,
            lineHeight: 42,
          }}
        >
          Your reading shelf
        </Heading>

        {/* ── Continue Reading ── */}
        {featuredBook && (() => {
          const progress = bookProgress[featuredBook.id]
          const percent = Math.round(progress.scrollProgress * 100)
          const chapterIndex = progress.currentChapterIndex
          const chapterCount = featuredBook.chapters.length
          const chapterTitle = featuredBook.chapters[chapterIndex]?.title
          const stats = bookStats[featuredBook.id]
          const chaptersLeft = chapterCount - chapterIndex - 1

          return (
            <View style={{ marginBottom: spacing.xxxl }}>
              <SectionHeader label="Continue Reading" />
              <Pressable onPress={() => router.push(`/reader?bookId=${featuredBook.id}`)}>
                <View
                  style={{
                    backgroundColor: colors.blackSoft,
                    borderRadius: radius.lg,
                    overflow: 'hidden',
                    paddingTop: spacing.xxl + 4,
                    paddingHorizontal: spacing.xl,
                    paddingBottom: spacing.xxl + 4,
                  }}
                >
                  {/* Full-width progress fill anchored to card bottom */}
                  <View
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: 5,
                      backgroundColor: 'rgba(255,255,255,0.08)',
                    }}
                  >
                    <View
                      style={{
                        height: '100%',
                        width: `${Math.min(100, percent)}%`,
                        backgroundColor: colors.oliveSoft,
                      }}
                    />
                  </View>

                  <Heading
                    variant="title"
                    style={{ fontSize: 22, lineHeight: 30, color: colors.white }}
                  >
                    {featuredBook.title}
                  </Heading>

                  <View style={{ gap: spacing.xs, marginTop: spacing.lg }}>
                    {chapterTitle && (
                      <BodyText
                        variant="meta"
                        style={{ color: 'rgba(255,255,255,0.60)' }}
                      >
                        {chapterTitle}
                      </BodyText>
                    )}
                    <BodyText variant="label" style={{ color: 'rgba(255,255,255,0.35)' }}>
                      Chapter {chapterIndex + 1} of {chapterCount}
                      {chaptersLeft > 0 ? ` · ${chaptersLeft} left` : ' · Last chapter'}
                    </BodyText>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: spacing.xl,
                    }}
                  >
                    <BodyText variant="meta" style={{ color: 'rgba(255,255,255,0.40)' }}>
                      {percent}% read
                    </BodyText>
                    <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'center' }}>
                      {stats?.totalReadingSeconds > 0 && (
                        <BodyText variant="meta" style={{ color: 'rgba(255,255,255,0.35)' }}>
                          {formatReadingTime(stats.totalReadingSeconds)} total
                        </BodyText>
                      )}
                      {stats?.lastOpenedAt && (
                        <BodyText variant="meta" style={{ color: colors.oliveSoft }}>
                          {relativeTime(stats.lastOpenedAt)}
                        </BodyText>
                      )}
                    </View>
                  </View>
                </View>
              </Pressable>
            </View>
          )
        })()}

        {/* ── Other In Progress ── */}
        {otherInProgress.length > 0 && (
          <View style={{ marginBottom: spacing.xxxl }}>
            <SectionHeader label="In Progress" count={otherInProgress.length} />
            <View style={{ gap: spacing.md }}>
              {otherInProgress.map((book) => {
                const progress = bookProgress[book.id]
                const percent = Math.round(progress.scrollProgress * 100)
                const chapterIndex = progress.currentChapterIndex
                const chapterCount = book.chapters.length
                const stats = bookStats[book.id]

                return (
                  <Pressable key={book.id} onPress={() => router.push(`/reader?bookId=${book.id}`)}>
                    <SurfaceCard
                      style={{
                        backgroundColor: colors.surfaceSoft,
                        paddingVertical: spacing.xl,
                        paddingLeft: spacing.xl + 10,
                        paddingRight: spacing.xl,
                        gap: spacing.md,
                        overflow: 'hidden',
                      }}
                    >
                      <View
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: 3,
                          backgroundColor: colors.oliveSoft,
                        }}
                      />
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                        }}
                      >
                        <Heading
                          variant="title"
                          style={{ flex: 1, marginRight: spacing.md, fontSize: 18, lineHeight: 24 }}
                        >
                          {book.title}
                        </Heading>
                        <BodyText variant="label" style={{ color: colors.olive }}>
                          {percent}%
                        </BodyText>
                      </View>

                      <BodyText variant="meta" style={{ color: colors.textMuted }}>
                        Chapter {chapterIndex + 1} of {chapterCount}
                        {stats?.lastOpenedAt ? ` · ${relativeTime(stats.lastOpenedAt)}` : ''}
                      </BodyText>

                      <ProgressBar progress={progress.scrollProgress} height={3} />
                    </SurfaceCard>
                  </Pressable>
                )
              })}
            </View>
          </View>
        )}

        {/* ── Not Started ── */}
        {unread.length > 0 && (
          <View>
            <SectionHeader
              label={sortedInProgress.length > 0 ? 'Not Started' : 'All Books'}
              count={unread.length}
            />
            <View style={{ gap: spacing.md }}>
              {unread.map((book) => {
                const chapterCount = book.chapters.length

                return (
                  <Pressable
                    key={book.id}
                    onPress={() => router.push(`/reader?bookId=${book.id}`)}
                  >
                    <SurfaceCard
                      style={{
                        backgroundColor: colors.surfaceSoft,
                        paddingVertical: spacing.xl,
                        paddingHorizontal: spacing.xl,
                        gap: spacing.sm,
                      }}
                    >
                      <BodyText
                        variant="label"
                        style={{ color: colors.olive }}
                      >
                        {readLength(chapterCount)}
                      </BodyText>

                      <Heading
                        variant="title"
                        style={{ fontSize: 18, lineHeight: 24 }}
                      >
                        {book.title}
                      </Heading>

                      <BodyText variant="meta" style={{ color: colors.textMuted }}>
                        {chapterCount} chapter{chapterCount !== 1 ? 's' : ''}
                      </BodyText>
                    </SurfaceCard>
                  </Pressable>
                )
              })}
            </View>
          </View>
        )}

        {/* ── Empty state ── */}
        {books.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: spacing.hero, gap: spacing.md }}>
            <BodyText variant="meta" style={{ color: colors.textMuted, textAlign: 'center' }}>
              No books yet. Import a book to get started.
            </BodyText>
          </View>
        )}

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: spacing.xxxl,
          }}
        >
          <Pressable onPress={() => router.back()}>
            <BodyText variant="meta" style={{ color: colors.olive }}>
              ← Back
            </BodyText>
          </Pressable>
          {source && (
            <BodyText variant="meta" style={{ color: colors.textMuted }}>
              via {source}
            </BodyText>
          )}
        </View>
      </ScrollView>
    </Screen>
  )
}

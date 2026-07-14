import { useCallback, useEffect, useState } from 'react'
import { Link, router, useFocusEffect } from 'expo-router'
import { ActivityIndicator, Pressable, View } from 'react-native'

import { BodyText } from '@/components/ui/BodyText'
import { BottomNav } from '@/components/ui/BottomNav'
import { BottomPlayerBar } from '@/components/ui/BottomPlayerBar'
import { Chip } from '@/components/ui/Chip'
import { Heading } from '@/components/ui/Heading'
import { PrimaryButton } from '@/components/ui/PrimaryButton'
import { Screen } from '@/components/ui/Screen'
import { SurfaceCard } from '@/components/ui/SurfaceCard'
import { useAuthStore } from '@/store/authSlice'
import { useReaderStore } from '@/store/readerSlice'
import { getBookById } from '@/repositories/bookRepository'
import type { Book } from '@/types'
import { colors, spacing } from '@/theme/tokens'

function formatReadingTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rem = minutes % 60
  return rem > 0 ? `${hours}h ${rem}m` : `${hours}h`
}

export default function HomeScreen() {
  const session = useAuthStore((s) => s.session)
  const isLoading = useAuthStore((s) => s.isLoading)
  const signOut = useAuthStore((s) => s.signOut)

  const activeBookId = useReaderStore((s) => s.activeBookId)
  const bookProgress = useReaderStore((s) => s.bookProgress)
  const bookStats = useReaderStore((s) => s.bookStats)
  const hasHydrated = useReaderStore((s) => s.hasHydrated)

  const [resumeBook, setResumeBook] = useState<Book | null>(null)

  const fetchResumeBook = useCallback(() => {
    const id = useReaderStore.getState().activeBookId
    if (!id) {
      setResumeBook(null)
      return
    }
    getBookById(id).then((result) => setResumeBook(result.book ?? null))
  }, [])

  // Initial + reactive: when hydration completes or activeBookId changes
  useEffect(() => {
    if (!hasHydrated) return
    fetchResumeBook()
  }, [hasHydrated, activeBookId, fetchResumeBook])

  // Re-fetch when screen regains focus (back from reader/library)
  useFocusEffect(
    useCallback(() => {
      fetchResumeBook()
    }, [fetchResumeBook])
  )

  const handleSignOut = async () => {
    await signOut()
    router.replace('/login')
  }

  if (isLoading) {
    return (
      <Screen>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            gap: spacing.md,
          }}
        >
          <ActivityIndicator size="large" color={colors.olive} />
          <BodyText>Restoring session...</BodyText>
        </View>
      </Screen>
    )
  }

  if (!session) {
    return (
      <Screen>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View style={{ width: '100%', maxWidth: 390 }}>
            <Heading
              variant="headline"
              style={{
                marginBottom: spacing.lg,
              }}
            >
              Session required
            </Heading>

            <BodyText
              style={{
                marginBottom: spacing.xl,
              }}
            >
              Authentication is not active yet for this session. Open the login
              screen and sign in with Supabase.
            </BodyText>

            <Link href="/login" asChild>
              <View>
                <PrimaryButton title="Go to Login" />
              </View>
            </Link>
          </View>
        </View>
      </Screen>
    )
  }

  const progress = activeBookId ? bookProgress[activeBookId] : null
  const progressPercent = progress ? Math.round(progress.scrollProgress * 100) : 0
  const currentChapterName = resumeBook
    ? resumeBook.chapters[progress?.currentChapterIndex ?? 0]?.title
    : null

  const allStats = Object.values(bookStats)
  const totalSessions = allStats.reduce((sum, s) => sum + s.sessionCount, 0)
  const totalSeconds = allStats.reduce((sum, s) => sum + s.totalReadingSeconds, 0)
  const hasStats = totalSessions > 0

  return (
    <Screen>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
        }}
      >
        <View
          style={{
            width: '100%',
            maxWidth: 390,
            flex: 1,
            justifyContent: 'space-between',
          }}
        >
          <View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: spacing.xxl,
              }}
            >
              <BodyText
                variant="label"
                style={{
                  color: colors.accentWarm,
                }}
              >
                NeuroFocus
              </BodyText>

              <BodyText
                variant="label"
                style={{
                  color: colors.textMuted,
                }}
              >
                Focus Mode
              </BodyText>
            </View>

            <Heading
              variant="display"
              style={{
                marginBottom: spacing.xl,
                maxWidth: '84%',
                fontSize: 36,
                lineHeight: 44,
              }}
            >
              The Pulse of Conscious Reading
            </Heading>

            <BodyText
              style={{
                marginBottom: spacing.xxxl,
                maxWidth: '72%',
                lineHeight: 28,
                color: colors.textSecondary,
              }}
            >
              A sanctuary for attention, memory, and slow thought. Built to feel
              more like a living manuscript than a mechanical interface.
            </BodyText>

            <View
              style={{
                flexDirection: 'row',
                gap: spacing.sm,
                marginBottom: spacing.xxxl,
              }}
            >
              <Chip label="Focus" active />
              <Chip label="Story" />
              <Chip label="Deep" />
            </View>

            {/* Resume card — shown when a book has been opened before */}
            {resumeBook ? (
              <Pressable onPress={() => router.push(`/reader?bookId=${resumeBook.id}`)}>
                <SurfaceCard
                  style={{
                    marginBottom: spacing.xl,
                    backgroundColor: colors.surfaceSoft,
                    padding: 24,
                  }}
                >
                  <BodyText
                    variant="label"
                    style={{
                      marginBottom: spacing.sm,
                      color: colors.accentWarm,
                    }}
                  >
                    Continue Reading
                  </BodyText>

                  <Heading
                    variant="headline"
                    style={{
                      marginBottom: spacing.md,
                      maxWidth: '88%',
                      fontSize: 26,
                      lineHeight: 34,
                    }}
                  >
                    {resumeBook.title}
                  </Heading>

                  <View style={{ flexDirection: 'row', gap: spacing.lg }}>
                    {currentChapterName && (
                      <BodyText variant="meta" style={{ color: colors.textMuted }}>
                        {currentChapterName}
                      </BodyText>
                    )}
                    <BodyText variant="meta" style={{ color: colors.olive }}>
                      {progressPercent}% complete
                    </BodyText>
                  </View>
                </SurfaceCard>
              </Pressable>
            ) : (
              <SurfaceCard
                style={{
                  marginBottom: spacing.xl,
                  backgroundColor: colors.surfaceSoft,
                  padding: 24,
                }}
              >
                <BodyText
                  variant="label"
                  style={{
                    marginBottom: spacing.sm,
                    color: colors.accentWarm,
                  }}
                >
                  Getting Started
                </BodyText>

                <Heading
                  variant="headline"
                  style={{
                    marginBottom: spacing.md,
                    maxWidth: '88%',
                    fontSize: 26,
                    lineHeight: 34,
                  }}
                >
                  Pick your first book
                </Heading>

                <BodyText
                  style={{
                    maxWidth: '88%',
                    lineHeight: 26,
                  }}
                >
                  Open the library to browse available reading and begin your
                  first focus session.
                </BodyText>
              </SurfaceCard>
            )}

            {/* Reading stats */}
            {hasStats && (
              <View
                style={{
                  flexDirection: 'row',
                  gap: spacing.md,
                  marginBottom: spacing.xl,
                }}
              >
                <View
                  style={{
                    flex: 1,
                    backgroundColor: colors.surface,
                    borderRadius: 28,
                    padding: spacing.lg,
                  }}
                >
                  <BodyText
                    variant="label"
                    style={{ marginBottom: spacing.sm, color: colors.textMuted }}
                  >
                    Reading Time
                  </BodyText>
                  <Heading variant="title" style={{ fontSize: 24, lineHeight: 30 }}>
                    {formatReadingTime(totalSeconds)}
                  </Heading>
                </View>

                <View
                  style={{
                    flex: 1,
                    backgroundColor: colors.oliveSoft,
                    borderRadius: 28,
                    padding: spacing.lg,
                  }}
                >
                  <BodyText
                    variant="label"
                    style={{ marginBottom: spacing.sm, color: colors.textMuted }}
                  >
                    Sessions
                  </BodyText>
                  <Heading variant="title" style={{ fontSize: 24, lineHeight: 30 }}>
                    {totalSessions}
                  </Heading>
                </View>
              </View>
            )}

            <View style={{ gap: spacing.md }}>
              {resumeBook && (
                <PrimaryButton
                  title="Resume Reading"
                  onPress={() => router.push(`/reader?bookId=${resumeBook.id}`)}
                />
              )}
              <PrimaryButton title="Browse Library" onPress={() => router.push('/library')} />
              <PrimaryButton title="Audio Sandbox" onPress={() => router.push('/audio-sandbox')} />
              <PrimaryButton title="Sign Out" onPress={handleSignOut} />
            </View>
          </View>

          <View
            style={{
              paddingTop: spacing.xxl,
              paddingBottom: spacing.sm,
              gap: spacing.md,
            }}
          >
            {resumeBook && currentChapterName && (
              <BottomPlayerBar
                title={resumeBook.title}
                subtitle={`${currentChapterName} · ${progressPercent}%`}
              />
            )}
            <BottomNav />
          </View>
        </View>
      </View>
    </Screen>
  )
}

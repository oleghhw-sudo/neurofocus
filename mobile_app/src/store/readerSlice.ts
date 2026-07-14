import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { getPlatformStorage } from '@/lib/storage'

interface BookProgress {
  currentChapterIndex: number
  scrollProgress: number
  audioPositionMs: Record<string, number>
  /** chapterId → mood key. Missing entry = Auto (use derived chapter mood). */
  audioMoodOverride: Record<string, string>
}

interface BookStats {
  sessionCount: number
  totalReadingSeconds: number
  lastOpenedAt: string
}

interface ReaderStore {
  bookProgress: Record<string, BookProgress>
  bookStats: Record<string, BookStats>
  activeBookId: string | null
  sessionStartedAt: number | null
  hasHydrated: boolean
  /** Global user preference — persists across sessions. Part of the scene manager input contract. */
  reduceLoad: boolean
  openBook: (bookId: string) => void
  closeBook: () => void
  setCurrentChapter: (index: number) => void
  setScrollProgress: (progress: number) => void
  setAudioPosition: (chapterId: string, positionMs: number) => void
  getAudioPosition: (chapterId: string) => number
  setAudioMoodOverride: (chapterId: string, mood: string | undefined) => void
  getAudioMoodOverride: (chapterId: string) => string | undefined
  setReduceLoad: (value: boolean) => void
}

const defaultProgress: BookProgress = {
  currentChapterIndex: 0,
  scrollProgress: 0,
  audioPositionMs: {},
  audioMoodOverride: {},
}

/**
 * Fills in fields that a persisted entry predates.
 *
 * `bookProgress[id] ?? defaultProgress` only guards a MISSING entry. An entry written by
 * an older build EXISTS but lacks whatever field was added since — so the `??` passes it
 * through and the next property access crashes (`prev.audioPositionMs[chapterId]` on
 * undefined). Every read of a persisted entry goes through here, so adding a field to
 * BookProgress cannot break an existing install again.
 */
function normalizeProgress(entry: Partial<BookProgress> | undefined): BookProgress {
  if (!entry) return defaultProgress
  return {
    currentChapterIndex: entry.currentChapterIndex ?? defaultProgress.currentChapterIndex,
    scrollProgress: entry.scrollProgress ?? defaultProgress.scrollProgress,
    audioPositionMs: entry.audioPositionMs ?? {},
    audioMoodOverride: entry.audioMoodOverride ?? {},
  }
}

/**
 * Reference-stable: returns the stored object itself, or the shared `defaultProgress`
 * singleton. Must NEVER construct a new object — this feeds `useReaderStore(selectProgress)`,
 * and zustand compares selector output by reference. A fresh object per call means a fresh
 * reference per render, which zustand reads as "state changed" → infinite render loop.
 *
 * Persisted entries are repaired once in `onRehydrateStorage`, so they are already complete
 * by the time anything reads them here.
 */
function getProgress(state: ReaderStore): BookProgress {
  if (!state.activeBookId) return defaultProgress
  return state.bookProgress[state.activeBookId] ?? defaultProgress
}

export function selectProgress(state: ReaderStore): BookProgress {
  return getProgress(state)
}

export const useReaderStore = create<ReaderStore>()(
  persist(
    (set, get) => ({
      bookProgress: {},
      bookStats: {},
      activeBookId: null,
      sessionStartedAt: null,
      hasHydrated: false,
      reduceLoad: false,

      openBook: (bookId) => {
        const { bookStats } = get()
        const prev = bookStats[bookId] ?? { sessionCount: 0, totalReadingSeconds: 0, lastOpenedAt: '' }
        set({
          activeBookId: bookId,
          sessionStartedAt: Date.now(),
          bookStats: {
            ...bookStats,
            [bookId]: {
              ...prev,
              sessionCount: prev.sessionCount + 1,
              lastOpenedAt: new Date().toISOString(),
            },
          },
        })
      },

      closeBook: () => {
        const { activeBookId, sessionStartedAt, bookStats } = get()
        if (!activeBookId || !sessionStartedAt) {
          set({ sessionStartedAt: null })
          return
        }
        const elapsed = Math.round((Date.now() - sessionStartedAt) / 1000)
        const prev = bookStats[activeBookId] ?? { sessionCount: 0, totalReadingSeconds: 0, lastOpenedAt: '' }
        set({
          sessionStartedAt: null,
          bookStats: {
            ...bookStats,
            [activeBookId]: {
              ...prev,
              totalReadingSeconds: prev.totalReadingSeconds + elapsed,
            },
          },
        })
      },

      setCurrentChapter: (index) => {
        const { activeBookId, bookProgress } = get()
        if (!activeBookId) return
        const prev = normalizeProgress(bookProgress[activeBookId])
        set({
          bookProgress: {
            ...bookProgress,
            [activeBookId]: { ...prev, currentChapterIndex: index },
          },
        })
      },

      setScrollProgress: (progress) => {
        const { activeBookId, bookProgress } = get()
        if (!activeBookId) return
        const prev = normalizeProgress(bookProgress[activeBookId])
        set({
          bookProgress: {
            ...bookProgress,
            [activeBookId]: { ...prev, scrollProgress: progress },
          },
        })
      },

      setAudioPosition: (chapterId, positionMs) => {
        const { activeBookId, bookProgress } = get()
        if (!activeBookId) return
        const prev = normalizeProgress(bookProgress[activeBookId])
        set({
          bookProgress: {
            ...bookProgress,
            [activeBookId]: {
              ...prev,
              audioPositionMs: { ...prev.audioPositionMs, [chapterId]: positionMs },
            },
          },
        })
      },

      getAudioPosition: (chapterId) => {
        const { activeBookId, bookProgress } = get()
        if (!activeBookId) return 0
        const prev = normalizeProgress(bookProgress[activeBookId])
        return prev.audioPositionMs[chapterId] ?? 0
      },

      setAudioMoodOverride: (chapterId, mood) => {
        const { activeBookId, bookProgress } = get()
        if (!activeBookId) return
        const prev = normalizeProgress(bookProgress[activeBookId])
        const nextOverride = { ...prev.audioMoodOverride }
        if (mood === undefined) {
          delete nextOverride[chapterId]
        } else {
          nextOverride[chapterId] = mood
        }
        set({
          bookProgress: {
            ...bookProgress,
            [activeBookId]: { ...prev, audioMoodOverride: nextOverride },
          },
        })
      },

      getAudioMoodOverride: (chapterId) => {
        const { activeBookId, bookProgress } = get()
        if (!activeBookId) return undefined
        const prev = normalizeProgress(bookProgress[activeBookId])
        return prev.audioMoodOverride?.[chapterId]
      },

      setReduceLoad: (value) => set({ reduceLoad: value }),
    }),
    {
      name: 'reader-state',
      storage: createJSONStorage(() => getPlatformStorage()),
      partialize: (state) => ({
        bookProgress: state.bookProgress,
        bookStats: state.bookStats,
        activeBookId: state.activeBookId,
        reduceLoad: state.reduceLoad,
      }),
      // Normalize persisted entries ONCE, here — not on every read.
      //
      // Entries written by older builds lack fields added since (e.g. `audioPositionMs`),
      // and `bookProgress[id] ?? defaultProgress` waves them through because they exist.
      // Repairing them inside the selector instead would return a fresh object on every
      // call; zustand compares selector output by reference, so that is an infinite
      // render loop. Fixing the data at the boundary keeps reads reference-stable.
      onRehydrateStorage: () => (state) => {
        const raw = state?.bookProgress
        const repaired: Record<string, BookProgress> = {}
        for (const [bookId, entry] of Object.entries(raw ?? {})) {
          repaired[bookId] = normalizeProgress(entry as Partial<BookProgress>)
        }
        useReaderStore.setState({ bookProgress: repaired, hasHydrated: true })
      },
    },
  ),
)

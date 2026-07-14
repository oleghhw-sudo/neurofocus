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
        const prev = bookProgress[activeBookId] ?? defaultProgress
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
        const prev = bookProgress[activeBookId] ?? defaultProgress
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
        const prev = bookProgress[activeBookId] ?? defaultProgress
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
        const prev = bookProgress[activeBookId] ?? defaultProgress
        return prev.audioPositionMs[chapterId] ?? 0
      },

      setAudioMoodOverride: (chapterId, mood) => {
        const { activeBookId, bookProgress } = get()
        if (!activeBookId) return
        const prev = bookProgress[activeBookId] ?? defaultProgress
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
        const prev = bookProgress[activeBookId] ?? defaultProgress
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
      onRehydrateStorage: () => () => {
        useReaderStore.setState({ hasHydrated: true })
      },
    },
  ),
)

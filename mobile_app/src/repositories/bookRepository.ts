import { supabase } from '@/lib/supabase'
import { booksMock } from '@/mocks/bookMock'
import type { Book, Chapter, Paragraph, Pacing } from '@/types'

interface BookRow {
  id: string
  title: string
}

interface ChapterRow {
  id: string
  book_id: string
  title: string
  audio_url: string | null
  audio_reduced_url: string | null
  sort_order: number
}

interface ParagraphRow {
  id: string
  chapter_id: string
  text: string
  mood: string
  intensity: number
  sort_order: number
  pacing: string | null
  is_transition: boolean
}

function assembleBooks(
  bookRows: BookRow[],
  chapterRows: ChapterRow[],
  paragraphRows: ParagraphRow[],
): Book[] {
  const paragraphsByChapter = new Map<string, Paragraph[]>()
  for (const p of paragraphRows) {
    const list = paragraphsByChapter.get(p.chapter_id) ?? []
    list.push({
      id: p.id,
      text: p.text,
      mood: p.mood,
      intensity: p.intensity,
      ...(p.pacing ? { pacing: p.pacing as Pacing } : {}),
      ...(p.is_transition ? { isTransition: true } : {}),
    })
    paragraphsByChapter.set(p.chapter_id, list)
  }

  const chaptersByBook = new Map<string, Chapter[]>()
  for (const c of chapterRows) {
    const list = chaptersByBook.get(c.book_id) ?? []
    list.push({
      id: c.id,
      title: c.title,
      ...(c.audio_url ? { audioUrl: c.audio_url } : {}),
      ...(c.audio_reduced_url ? { audioReducedUrl: c.audio_reduced_url } : {}),
      paragraphs: paragraphsByChapter.get(c.id) ?? [],
    })
    chaptersByBook.set(c.book_id, list)
  }

  return bookRows.map((b) => ({
    id: b.id,
    title: b.title,
    chapters: chaptersByBook.get(b.id) ?? [],
  }))
}

export type ContentSource = 'supabase' | 'mock'

/**
 * Why the last fetch fell back to mock data. Surfaced in the reader's debug overlay
 * so a silent degradation cannot hide again.
 *
 * Mock data carries NO scene annotations (no `pacing`, no `isTransition`). Falling back
 * therefore does not merely swap the content — it flattens the paragraph-level signal:
 * every crossfade lands on the 3000ms default and the stability threshold is never
 * bypassed. A silent fallback masked exactly this for two months.
 */
export let lastFallbackReason: string | null = null

function fallback<T>(scope: string, reason: string, value: T): { source: ContentSource } & { value: T } {
  lastFallbackReason = `${scope}: ${reason}`
  console.warn(
    `[bookRepository] SUPABASE FAILED → MOCK FALLBACK (${scope})\n` +
      `  reason: ${reason}\n` +
      `  consequence: mock data has no pacing/isTransition — the scene engine runs flat.`,
  )
  return { source: 'mock', value }
}

export async function getBooks(): Promise<{ books: Book[]; source: ContentSource }> {
  try {
    const [booksRes, chaptersRes, paragraphsRes] = await Promise.all([
      supabase.from('books').select('id, title').order('created_at'),
      supabase.from('chapters').select('id, book_id, title, audio_url, audio_reduced_url, sort_order').order('sort_order'),
      supabase.from('paragraphs').select('id, chapter_id, text, mood, intensity, sort_order, pacing, is_transition').order('sort_order'),
    ])

    if (booksRes.error || !booksRes.data?.length) {
      return {
        books: fallback('getBooks', booksRes.error?.message ?? 'books table empty', booksMock).value,
        source: 'mock',
      }
    }
    if (chaptersRes.error || paragraphsRes.error) {
      const reason = chaptersRes.error?.message ?? paragraphsRes.error?.message ?? 'unknown'
      return { books: fallback('getBooks', reason, booksMock).value, source: 'mock' }
    }

    lastFallbackReason = null
    console.log(`[bookRepository] getBooks → supabase (${booksRes.data.length} books)`)
    return { books: assembleBooks(booksRes.data, chaptersRes.data ?? [], paragraphsRes.data ?? []), source: 'supabase' }
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err)
    return { books: fallback('getBooks', reason, booksMock).value, source: 'mock' }
  }
}

export async function getBookById(id: string): Promise<{ book: Book | undefined; source: ContentSource }> {
  const mockBook = () => booksMock.find((b) => b.id === id)

  try {
    const [bookRes, chaptersRes] = await Promise.all([
      supabase.from('books').select('id, title').eq('id', id).single(),
      supabase.from('chapters').select('id, book_id, title, audio_url, audio_reduced_url, sort_order').eq('book_id', id).order('sort_order'),
    ])

    if (bookRes.error || !bookRes.data) {
      return {
        book: fallback('getBookById', bookRes.error?.message ?? `book "${id}" not found`, mockBook()).value,
        source: 'mock',
      }
    }

    // Previously unchecked — a chapters error silently produced a book with zero chapters.
    if (chaptersRes.error) {
      return { book: fallback('getBookById', chaptersRes.error.message, mockBook()).value, source: 'mock' }
    }

    const chapterIds = (chaptersRes.data ?? []).map((c) => c.id)
    const paragraphsRes = chapterIds.length > 0
      ? await supabase
          .from('paragraphs')
          .select('id, chapter_id, text, mood, intensity, sort_order, pacing, is_transition')
          .in('chapter_id', chapterIds)
          .order('sort_order')
      : { data: [], error: null }

    if (paragraphsRes.error) {
      return { book: fallback('getBookById', paragraphsRes.error.message, mockBook()).value, source: 'mock' }
    }

    lastFallbackReason = null
    console.log(`[bookRepository] getBookById(${id}) → supabase`)
    return { book: assembleBooks([bookRes.data], chaptersRes.data ?? [], paragraphsRes.data ?? [])[0], source: 'supabase' }
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err)
    return { book: fallback('getBookById', reason, mockBook()).value, source: 'mock' }
  }
}

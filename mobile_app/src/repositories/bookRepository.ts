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

export async function getBooks(): Promise<{ books: Book[]; source: ContentSource }> {
  try {
    const [booksRes, chaptersRes, paragraphsRes] = await Promise.all([
      supabase.from('books').select('id, title').order('created_at'),
      supabase.from('chapters').select('id, book_id, title, audio_url, audio_reduced_url, sort_order').order('sort_order'),
      supabase.from('paragraphs').select('id, chapter_id, text, mood, intensity, sort_order, pacing, is_transition').order('sort_order'),
    ])

    if (booksRes.error || !booksRes.data?.length) {
      console.log('[bookRepository] getBooks → mock (reason:', booksRes.error?.message ?? 'empty', ')')
      return { books: booksMock, source: 'mock' }
    }
    if (chaptersRes.error || paragraphsRes.error) {
      console.log('[bookRepository] getBooks → mock (chapters/paragraphs error)')
      return { books: booksMock, source: 'mock' }
    }

    console.log(`[bookRepository] getBooks → supabase (${booksRes.data.length} books)`)
    return { books: assembleBooks(booksRes.data, chaptersRes.data ?? [], paragraphsRes.data ?? []), source: 'supabase' }
  } catch (err) {
    console.log('[bookRepository] getBooks → mock (exception:', err, ')')
    return { books: booksMock, source: 'mock' }
  }
}

export async function getBookById(id: string): Promise<{ book: Book | undefined; source: ContentSource }> {
  try {
    const [bookRes, chaptersRes] = await Promise.all([
      supabase.from('books').select('id, title').eq('id', id).single(),
      supabase.from('chapters').select('id, book_id, title, audio_url, audio_reduced_url, sort_order').eq('book_id', id).order('sort_order'),
    ])

    if (bookRes.error || !bookRes.data) {
      console.log('[bookRepository] getBookById → mock (reason:', bookRes.error?.message ?? 'not found', ')')
      return { book: booksMock.find((b) => b.id === id), source: 'mock' }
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
      console.log('[bookRepository] getBookById → mock (paragraphs error)')
      return { book: booksMock.find((b) => b.id === id), source: 'mock' }
    }

    console.log(`[bookRepository] getBookById(${id}) → supabase`)
    return { book: assembleBooks([bookRes.data], chaptersRes.data ?? [], paragraphsRes.data ?? [])[0], source: 'supabase' }
  } catch (err) {
    console.log('[bookRepository] getBookById → mock (exception:', err, ')')
    return { book: booksMock.find((b) => b.id === id), source: 'mock' }
  }
}

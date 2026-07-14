/**
 * One-time script: creates content tables and seeds data via Supabase REST.
 * Run: node scripts/apply-content-schema.mjs
 *
 * Uses the anon key (RLS applies), but since the tables don't exist yet
 * we use the SQL editor approach via supabase-js rpc if available,
 * otherwise falls back to direct insert after tables are created manually.
 *
 * NOTE: Supabase anon key cannot run DDL (CREATE TABLE).
 * You must run the migration SQL in the Supabase Dashboard SQL Editor first:
 *   File: supabase/migrations/001_content_schema.sql
 *
 * This script seeds the data after tables exist.
 */

import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Read .env manually (no dotenv dependency)
const envPath = resolve(__dirname, '..', '.env')
const envContent = readFileSync(envPath, 'utf-8')
const env = Object.fromEntries(
  envContent.split('\n').filter(Boolean).map((l) => l.split('='))
)

const url = env.EXPO_PUBLIC_SUPABASE_URL
const key = env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY

if (!url || !key) {
  console.error('Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env')
  process.exit(1)
}

const supabase = createClient(url, key)

async function seed() {
  console.log('Checking if books table exists...')

  const { data: books, error: booksErr } = await supabase.from('books').select('id').limit(1)

  if (booksErr) {
    console.error('\n❌ Cannot read books table:', booksErr.message)
    console.log('\n→ You need to run the migration first.')
    console.log('  Open your Supabase Dashboard → SQL Editor → paste contents of:')
    console.log('  supabase/migrations/001_content_schema.sql')
    console.log('  Then run this script again.\n')
    process.exit(1)
  }

  if (books.length > 0) {
    console.log('✓ Books table already has data. Checking counts...')
    const { count: bookCount } = await supabase.from('books').select('*', { count: 'exact', head: true })
    const { count: chapterCount } = await supabase.from('chapters').select('*', { count: 'exact', head: true })
    const { count: paragraphCount } = await supabase.from('paragraphs').select('*', { count: 'exact', head: true })
    console.log(`  ${bookCount} books, ${chapterCount} chapters, ${paragraphCount} paragraphs`)
    console.log('✓ Seed not needed — data already exists.\n')
    return
  }

  console.log('Seeding books...')
  const { error: e1 } = await supabase.from('books').insert([
    { id: 'book-1', title: 'The Biological Manuscript' },
    { id: 'book-2', title: 'Cartography of Silence' },
  ])
  if (e1) { console.error('books insert failed:', e1.message); process.exit(1) }

  console.log('Seeding chapters...')
  const { error: e2 } = await supabase.from('chapters').insert([
    { id: 'chapter-1', book_id: 'book-1', title: 'The Weight of Attention', sort_order: 0 },
    { id: 'chapter-2', book_id: 'book-1', title: 'The Architecture of Slow Thought', sort_order: 1 },
    { id: 'chapter-3', book_id: 'book-2', title: 'The First Quiet', sort_order: 0 },
    { id: 'chapter-4', book_id: 'book-2', title: 'Listening Below Language', sort_order: 1 },
  ])
  if (e2) { console.error('chapters insert failed:', e2.message); process.exit(1) }

  console.log('Seeding paragraphs...')
  const { error: e3 } = await supabase.from('paragraphs').insert([
    { id: 'p-1',  chapter_id: 'chapter-1', text: 'There is a kind of reading that changes the texture of time. It begins not with comprehension, but with stillness — the quiet negotiation between a wandering mind and the patience of a sentence.', mood: 'calm', intensity: 1, sort_order: 0 },
    { id: 'p-2',  chapter_id: 'chapter-1', text: 'The first word matters less than the space before it. That pause, barely a breath, is where attention gathers itself. It is the threshold between noise and thought.', mood: 'focused', intensity: 2, sort_order: 1 },
    { id: 'p-3',  chapter_id: 'chapter-1', text: 'We speak of paying attention as though it costs something. It does. Every sentence you truly enter demands a small withdrawal from the bank of distraction. What you get in return is harder to name.', mood: 'reflective', intensity: 2, sort_order: 2 },
    { id: 'p-4',  chapter_id: 'chapter-1', text: 'A paragraph, read deeply, leaves a residue. Not of information — of feeling. The body registers what the mind skims over. A shift in rhythm. A phrase that sticks without reason.', mood: 'calm', intensity: 1, sort_order: 3 },
    { id: 'p-5',  chapter_id: 'chapter-1', text: 'This is the biological manuscript: the record your nervous system keeps of every encounter with language. It is written in attention, revised by memory, and read back in dreams.', mood: 'deep', intensity: 3, sort_order: 4 },
    { id: 'p-6',  chapter_id: 'chapter-2', text: 'Speed is the enemy of depth. The faster you move through a text, the less it moves through you. Slow reading is not inefficiency — it is a different kind of processing entirely.', mood: 'focused', intensity: 2, sort_order: 0 },
    { id: 'p-7',  chapter_id: 'chapter-2', text: 'Consider how a building feels different when you walk through it slowly. The proportions reveal themselves. The light shifts. A doorway becomes a transition, not just an opening.', mood: 'calm', intensity: 1, sort_order: 1 },
    { id: 'p-8',  chapter_id: 'chapter-2', text: 'Text has architecture too. Sentences bear weight. Paragraphs create rooms. A well-placed line break is a window — a moment where the reader is invited to look up and see where they are.', mood: 'reflective', intensity: 2, sort_order: 2 },
    { id: 'p-9',  chapter_id: 'chapter-3', text: 'Silence is not the absence of sound. It is the presence of space — a clearing in the forest of stimulation where something older and slower can finally speak.', mood: 'calm', intensity: 1, sort_order: 0 },
    { id: 'p-10', chapter_id: 'chapter-3', text: 'We fear silence because it asks us to meet ourselves. Without the hum of notification, the scroll of content, we are left with a question we have been avoiding.', mood: 'deep', intensity: 3, sort_order: 1 },
    { id: 'p-11', chapter_id: 'chapter-3', text: 'The cartographer of silence does not draw borders. She maps the spaces between things — the held breath before a decision, the long exhale after understanding.', mood: 'reflective', intensity: 2, sort_order: 2 },
    { id: 'p-12', chapter_id: 'chapter-4', text: 'Beneath every sentence there is a rhythm that predates words. It is the pulse of intention — the reason someone began to speak before they knew what they would say.', mood: 'focused', intensity: 2, sort_order: 0 },
    { id: 'p-13', chapter_id: 'chapter-4', text: 'To listen below language is to attend to this pulse. Not what is said, but what is meant. Not the argument, but the need behind it.', mood: 'calm', intensity: 1, sort_order: 1 },
    { id: 'p-14', chapter_id: 'chapter-4', text: 'A reader who learns this skill carries it beyond the page. Conversations deepen. Conflicts soften. The world becomes legible in a way that has nothing to do with literacy.', mood: 'deep', intensity: 3, sort_order: 2 },
  ])
  if (e3) { console.error('paragraphs insert failed:', e3.message); process.exit(1) }

  console.log('\n✓ Seed complete: 2 books, 4 chapters, 14 paragraphs\n')
}

seed().catch((err) => { console.error(err); process.exit(1) })

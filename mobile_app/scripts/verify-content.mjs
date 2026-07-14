/**
 * Verify Supabase content is readable.
 * Tests both anon and the actual query paths used by the app.
 */

import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const envPath = resolve(__dirname, '..', '.env')
const envContent = readFileSync(envPath, 'utf-8')
const env = Object.fromEntries(
  envContent.split('\n').filter(Boolean).map((l) => l.split('='))
)

const url = env.EXPO_PUBLIC_SUPABASE_URL
const key = env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const supabase = createClient(url, key)

async function verify() {
  console.log('Testing anon read access...\n')

  const { data: books, error: booksErr } = await supabase.from('books').select('id, title')
  if (booksErr) {
    console.log('❌ books: RLS blocks anon reads —', booksErr.message)
    console.log('\n   This means the app will fall back to mock data unless the user is signed in.')
    console.log('   The RLS policies only allow "authenticated" role.')
    console.log('\n   Options:')
    console.log('   a) Add an anon read policy (run in SQL Editor):')
    console.log('      create policy "Books are readable by anon" on books for select to anon using (true);')
    console.log('      create policy "Chapters are readable by anon" on chapters for select to anon using (true);')
    console.log('      create policy "Paragraphs are readable by anon" on paragraphs for select to anon using (true);')
    console.log('   b) Keep it auth-only — real data loads after sign-in, mock before.\n')
    return
  }

  if (!books || books.length === 0) {
    console.log('❌ books table is empty — seed was not applied')
    return
  }

  console.log(`✓ books: ${books.length} rows`)
  for (const b of books) console.log(`  - ${b.id}: ${b.title}`)

  const { data: chapters, error: chapErr } = await supabase.from('chapters').select('id, book_id, title, sort_order').order('sort_order')
  if (chapErr) {
    console.log('❌ chapters:', chapErr.message)
    return
  }
  console.log(`✓ chapters: ${chapters.length} rows`)

  const { data: paragraphs, error: paraErr } = await supabase.from('paragraphs').select('id, chapter_id, sort_order').order('sort_order')
  if (paraErr) {
    console.log('❌ paragraphs:', paraErr.message)
    return
  }
  console.log(`✓ paragraphs: ${paragraphs.length} rows`)

  console.log('\n✓ All content readable via anon key. App will load from Supabase.\n')
}

verify().catch((err) => { console.error(err); process.exit(1) })

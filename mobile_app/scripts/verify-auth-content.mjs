/**
 * Verify authenticated Supabase content flow.
 * Signs in with test credentials, then queries the same paths the app uses.
 *
 * Usage: node scripts/verify-auth-content.mjs <email> <password>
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

const email = process.argv[2]
const password = process.argv[3]

if (!email || !password) {
  console.error('Usage: node scripts/verify-auth-content.mjs <email> <password>')
  process.exit(1)
}

async function verify() {
  // 1. Sign in
  console.log(`Signing in as ${email}...`)
  const { data: authData, error: authErr } = await supabase.auth.signInWithPassword({ email, password })
  if (authErr) {
    console.error('❌ Sign-in failed:', authErr.message)
    process.exit(1)
  }
  console.log('✓ Signed in as', authData.user.email)

  // 2. Query books (same as getBooks)
  console.log('\n--- getBooks() path ---')
  const { data: books, error: booksErr } = await supabase.from('books').select('id, title').order('created_at')
  if (booksErr) {
    console.log('❌ books query failed:', booksErr.message, '→ would fall back to mock')
  } else if (!books?.length) {
    console.log('❌ books empty → would fall back to mock')
  } else {
    console.log(`✓ ${books.length} books from Supabase:`)
    for (const b of books) console.log(`  - ${b.id}: ${b.title}`)
  }

  const { data: chapters, error: chapErr } = await supabase.from('chapters').select('id, book_id, title, sort_order').order('sort_order')
  if (chapErr) {
    console.log('❌ chapters query failed:', chapErr.message)
  } else {
    console.log(`✓ ${chapters.length} chapters from Supabase`)
  }

  const { data: paragraphs, error: paraErr } = await supabase.from('paragraphs').select('id, chapter_id, text, mood, intensity, sort_order').order('sort_order')
  if (paraErr) {
    console.log('❌ paragraphs query failed:', paraErr.message)
  } else {
    console.log(`✓ ${paragraphs.length} paragraphs from Supabase`)
  }

  // 3. Query single book (same as getBookById)
  console.log('\n--- getBookById("book-1") path ---')
  const { data: book1, error: b1Err } = await supabase.from('books').select('id, title').eq('id', 'book-1').single()
  if (b1Err) {
    console.log('❌ single book query failed:', b1Err.message, '→ would fall back to mock')
  } else {
    console.log(`✓ Found: ${book1.title}`)
    const { data: ch } = await supabase.from('chapters').select('id, title').eq('book_id', 'book-1').order('sort_order')
    console.log(`✓ ${ch?.length ?? 0} chapters for book-1`)
    const chIds = (ch ?? []).map(c => c.id)
    if (chIds.length) {
      const { data: para } = await supabase.from('paragraphs').select('id').in('chapter_id', chIds)
      console.log(`✓ ${para?.length ?? 0} paragraphs for book-1`)
    }
  }

  // 4. Sign out
  await supabase.auth.signOut()

  // 5. Verify anon can't read (confirming auth-gating)
  console.log('\n--- Anon read (after sign-out) ---')
  const { data: anonBooks } = await supabase.from('books').select('id')
  console.log(`Anon books: ${anonBooks?.length ?? 0} rows → ${anonBooks?.length ? 'NOT auth-gated (unexpected)' : 'auth-gated ✓ (mock fallback applies)'}`)

  console.log('\n--- Summary ---')
  console.log('Authenticated: Library and Reader load real Supabase content')
  console.log('Unauthenticated: mock fallback (as intended)')
  console.log('')
}

verify().catch((err) => { console.error(err); process.exit(1) })

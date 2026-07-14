#!/usr/bin/env node

/**
 * import-book.mjs — Import a markdown book file into Supabase.
 *
 * Usage:
 *   node scripts/import-book.mjs content/my-book.md
 *   node scripts/import-book.mjs content/my-book.md --dry-run
 *
 * Requires .env.local with:
 *   SUPABASE_URL=https://your-project.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
 *
 * Behavior:
 *   - Upserts the book row
 *   - Deletes all existing chapters + paragraphs for that book (cascade)
 *   - Re-inserts chapters + paragraphs from the markdown
 *   - This is a full replacement, not a merge
 */

import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

// ── Check args ───────────────────────────────────────────────────

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const file = args.find((a) => !a.startsWith('--'))

if (!file) {
  console.error('Usage: node scripts/import-book.mjs <path-to-markdown> [--dry-run]')
  console.error('')
  console.error('Examples:')
  console.error('  node scripts/import-book.mjs content/echoes-of-perception.md')
  console.error('  node scripts/import-book.mjs content/echoes-of-perception.md --dry-run')
  process.exit(1)
}

// ── Load .env.local ──────────────────────────────────────────────

const ROOT = new URL('..', import.meta.url).pathname

function loadEnv() {
  const envPath = resolve(ROOT, '.env.local')
  if (!existsSync(envPath)) {
    console.error('Error: Missing .env.local')
    console.error('')
    console.error('Create mobile_app/.env.local with:')
    console.error('  SUPABASE_URL=https://your-project.supabase.co')
    console.error('  SUPABASE_SERVICE_ROLE_KEY=your-service-role-key')
    process.exit(1)
  }
  const lines = readFileSync(envPath, 'utf-8').split('\n')
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIndex = trimmed.indexOf('=')
    if (eqIndex === -1) continue
    const key = trimmed.slice(0, eqIndex).trim()
    const val = trimmed.slice(eqIndex + 1).trim()
    if (!process.env[key]) process.env[key] = val
  }
}

// ── Parse markdown ───────────────────────────────────────────────

function parseBookMarkdown(content, filePath) {
  const errors = []

  // Extract frontmatter
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/)
  if (!fmMatch) {
    errors.push('Missing frontmatter block. Expected:\n  ---\n  id: book-slug\n  title: Book Title\n  ---')
    return { errors }
  }

  const frontmatter = {}
  for (const line of fmMatch[1].split('\n')) {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) continue
    const k = line.slice(0, colonIdx).trim()
    const v = line.slice(colonIdx + 1).trim()
    frontmatter[k] = v
  }

  if (!frontmatter.id) errors.push('Frontmatter missing required field: id')
  if (!frontmatter.title) errors.push('Frontmatter missing required field: title')
  if (errors.length > 0) return { errors }

  // Extract chapters
  const body = content.slice(fmMatch[0].length).trim()

  if (!body.startsWith('## Chapter:')) {
    errors.push('No chapters found. Content must start with: ## Chapter: Title')
    return { errors }
  }

  // Split on chapter headings — first element is empty (before first ##) so filter it
  const chapterBlocks = body.split(/^## Chapter:\s*/m).filter(Boolean)

  if (chapterBlocks.length === 0) {
    errors.push('No chapters found. Add chapters with: ## Chapter: Title')
    return { errors }
  }

  const chapters = []

  for (let i = 0; i < chapterBlocks.length; i++) {
    const block = chapterBlocks[i]
    const lines = block.split('\n')
    const title = lines[0].trim()

    if (!title) {
      errors.push(`Chapter ${i + 1}: empty title after "## Chapter:"`)
      continue
    }

    const VALID_MOODS = ['calm', 'focused', 'reflective', 'deep']
    const VALID_PACING = ['slow', 'moderate', 'fast']

    let audioUrl = null
    let audioReducedUrl = null
    let mood = 'calm'
    let intensity = 1
    let pacing = null
    let li = 1

    // Scan directive lines (audio / audio-reduced / mood / intensity / pacing) until a
    // blank or body line. Order does not matter. Stops at the first blank or
    // unrecognised line.
    while (li < lines.length) {
      const l = lines[li].trim()
      if (l === '') break // blank line ends the directive block

      if (l.startsWith('audio-reduced:')) {
        const val = l.slice('audio-reduced:'.length).trim()
        if (!val) errors.push(`Chapter "${title}": audio-reduced directive is empty`)
        else audioReducedUrl = val
        li++
      } else if (l.startsWith('audio:')) {
        const val = l.slice('audio:'.length).trim()
        if (!val) errors.push(`Chapter "${title}": audio directive is empty`)
        else audioUrl = val
        li++
      } else if (l.startsWith('pacing:')) {
        const val = l.slice('pacing:'.length).trim().toLowerCase()
        if (!VALID_PACING.includes(val)) {
          errors.push(`Chapter "${title}": pacing must be one of: ${VALID_PACING.join(', ')} — got "${val}"`)
        } else {
          pacing = val
        }
        li++
      } else if (l.startsWith('mood:')) {
        const val = l.slice('mood:'.length).trim().toLowerCase()
        if (!VALID_MOODS.includes(val)) {
          errors.push(`Chapter "${title}": mood must be one of: ${VALID_MOODS.join(', ')} — got "${val}"`)
        } else {
          mood = val
        }
        li++
      } else if (l.startsWith('intensity:')) {
        const raw = l.slice('intensity:'.length).trim()
        const val = parseInt(raw, 10)
        if (![1, 2, 3].includes(val)) {
          errors.push(`Chapter "${title}": intensity must be 1, 2, or 3 — got "${raw}"`)
        } else {
          intensity = val
        }
        li++
      } else {
        break // unrecognised line — body starts here
      }
    }

    const bodyText = lines.slice(li).join('\n').trim()
    const rawBlocks = bodyText
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0)

    if (rawBlocks.length === 0) {
      errors.push(`Chapter "${title}": no paragraphs found`)
      continue
    }

    // Parse per-paragraph annotations. A block may start with a
    // {mood:X, intensity:Y, pacing:Z, transition} annotation line. When present it
    // overrides the chapter-level defaults for that paragraph only. Chapter defaults
    // apply to unannotated paragraphs.
    //
    // pacing drives the scene crossfade duration; transition marks an explicit scene
    // boundary that bypasses the stability threshold in useStableSoundState.
    const paragraphObjects = rawBlocks.map((block, pIndex) => {
      const annMatch = block.match(/^\{([^}]+)\}\n([\s\S]*)/)
      let pMood = mood
      let pIntensity = intensity
      let pPacing = pacing
      let pIsTransition = false
      let text = block

      if (annMatch) {
        const annStr = annMatch[1]
        text = annMatch[2].trim()

        const moodMatch = annStr.match(/mood\s*:\s*(\w+)/)
        if (moodMatch) {
          const val = moodMatch[1].toLowerCase()
          if (VALID_MOODS.includes(val)) {
            pMood = val
          } else {
            errors.push(`Chapter "${title}", paragraph ${pIndex + 1}: mood must be one of: ${VALID_MOODS.join(', ')} — got "${val}"`)
          }
        }

        const intMatch = annStr.match(/intensity\s*:\s*(\d)/)
        if (intMatch) {
          const val = parseInt(intMatch[1], 10)
          if ([1, 2, 3].includes(val)) {
            pIntensity = val
          } else {
            errors.push(`Chapter "${title}", paragraph ${pIndex + 1}: intensity must be 1, 2, or 3 — got "${intMatch[1]}"`)
          }
        }

        const pacingMatch = annStr.match(/pacing\s*:\s*(\w+)/)
        if (pacingMatch) {
          const val = pacingMatch[1].toLowerCase()
          if (VALID_PACING.includes(val)) {
            pPacing = val
          } else {
            errors.push(`Chapter "${title}", paragraph ${pIndex + 1}: pacing must be one of: ${VALID_PACING.join(', ')} — got "${val}"`)
          }
        }

        // `transition` is a bare flag — its presence marks a scene boundary.
        if (/(^|,)\s*transition\s*(,|$)/.test(annStr)) {
          pIsTransition = true
        }
      }

      return { text, mood: pMood, intensity: pIntensity, pacing: pPacing, is_transition: pIsTransition }
    })

    const chapterId = `${frontmatter.id}-ch-${i + 1}`

    chapters.push({
      id: chapterId,
      book_id: frontmatter.id,
      title,
      audio_url: audioUrl,
      audio_reduced_url: audioReducedUrl,
      mood,
      intensity,
      pacing,
      sort_order: i,
      paragraphs: paragraphObjects.map((p, pIndex) => ({
        id: `${chapterId}-p-${pIndex + 1}`,
        chapter_id: chapterId,
        text: p.text,
        mood: p.mood,
        intensity: p.intensity,
        pacing: p.pacing,
        is_transition: p.is_transition,
        sort_order: pIndex,
      })),
    })
  }

  if (errors.length > 0) return { errors }

  return {
    book: { id: frontmatter.id, title: frontmatter.title },
    chapters,
    errors: [],
  }
}

// ── Audio engine constants (mirrors src/lib/mood.ts) ─────────────
//
// Stable-Volume Principle: volume does not encode semantics. Every mood plays at the
// same level, every intensity multiplier is 1.0. Scene difference comes from texture
// and timbre, not loudness. Keep these in sync with MOOD_PRESETS / INTENSITY_VOLUME_CURVES
// in src/lib/mood.ts — a divergence here makes the dry-run report volumes the app
// never plays.

const MOOD_BASE_VOLUME = { calm: 0.4, focused: 0.4, reflective: 0.4, deep: 0.4 }

const INTENSITY_VOLUME_CURVES = {
  calm:       { 1: 1.0, 2: 1.0, 3: 1.0 },
  focused:    { 1: 1.0, 2: 1.0, 3: 1.0 },
  reflective: { 1: 1.0, 2: 1.0, 3: 1.0 },
  deep:       { 1: 1.0, 2: 1.0, 3: 1.0 },
}

function getEffectiveVolume(mood, intensity) {
  const base = MOOD_BASE_VOLUME[mood] ?? 0.35
  const factor = INTENSITY_VOLUME_CURVES[mood]?.[intensity] ?? 1.0
  return Math.min(1, Math.max(0, base * factor))
}

function deriveChapterMood(paragraphs) {
  if (paragraphs.length === 0) return { mood: 'calm', intensity: 1 }

  const counts = {}
  let intensitySum = 0

  for (const p of paragraphs) {
    counts[p.mood] = (counts[p.mood] ?? 0) + 1
    intensitySum += Math.min(3, Math.max(1, p.intensity))
  }

  let dominant = 'calm'
  let max = 0
  for (const [m, c] of Object.entries(counts)) {
    if (c > max) { max = c; dominant = m }
  }

  const avg = intensitySum / paragraphs.length
  const intensity = Math.min(3, Math.max(1, Math.round(avg)))

  return { mood: dominant, intensity }
}

// ── Dry run report ───────────────────────────────────────────────

function printDryRun(book, chapters) {
  console.log('--- DRY RUN (no changes written) ---')
  console.log('')
  console.log(`Book: "${book.title}" (${book.id})`)
  console.log(`Chapters: ${chapters.length}`)
  console.log(`Paragraphs: ${chapters.reduce((n, c) => n + c.paragraphs.length, 0)}`)
  console.log('')

  for (const ch of chapters) {
    const audioTag = ch.audio_url ? ' [audio]' : ''
    console.log(`  ${ch.sort_order + 1}. "${ch.title}" — ${ch.paragraphs.length} paragraphs${audioTag}`)
    console.log(`     id: ${ch.id}`)
    const pacingDefault = ch.pacing ? `  pacing=${ch.pacing}` : ''
    console.log(`     chapter default: mood=${ch.mood}  intensity=${ch.intensity}${pacingDefault}`)
    if (ch.audio_url) {
      console.log(`     audio: ${ch.audio_url}`)
    }
    if (ch.audio_reduced_url) {
      console.log(`     audio-reduced: ${ch.audio_reduced_url}`)
    }

    // Per-paragraph overrides
    const overrides = ch.paragraphs.filter(
      (p) =>
        p.mood !== ch.mood ||
        p.intensity !== ch.intensity ||
        p.pacing !== (ch.pacing ?? null) ||
        p.is_transition,
    )
    if (overrides.length > 0) {
      console.log(`     paragraph overrides: ${overrides.length} of ${ch.paragraphs.length}`)
      for (const p of overrides) {
        const parts = [`mood=${p.mood}`, `intensity=${p.intensity}`]
        if (p.pacing) parts.push(`pacing=${p.pacing}`)
        if (p.is_transition) parts.push('transition')
        console.log(`       p${p.sort_order + 1}: ${parts.join('  ')}`)
      }
    }

    // Scene signal coverage — the paragraph-level engine is only as good as its input.
    const annotated = ch.paragraphs.filter((p) => p.pacing).length
    const transitions = ch.paragraphs.filter((p) => p.is_transition).length
    console.log(
      `     scene signal: pacing on ${annotated}/${ch.paragraphs.length} paragraphs, ${transitions} transition${transitions === 1 ? '' : 's'}`,
    )
    if (annotated === 0) {
      console.log(`     ⚠ no pacing anywhere — every crossfade falls back to 3000ms`)
    }

    // Derived effective values (what the app will actually hear)
    const derived = deriveChapterMood(ch.paragraphs)
    const vol = getEffectiveVolume(derived.mood, derived.intensity)
    const volPct = (vol * 100).toFixed(0)
    console.log(`     effective: mood=${derived.mood}  intensity=${derived.intensity}  volume=${volPct}%`)

    const moodDiffers = derived.mood !== ch.mood
    const intensityDiffers = derived.intensity !== ch.intensity
    if (moodDiffers || intensityDiffers) {
      const parts = []
      if (moodDiffers) parts.push(`mood ${ch.mood} → ${derived.mood}`)
      if (intensityDiffers) parts.push(`intensity ${ch.intensity} → ${derived.intensity}`)
      console.log(`     ⚠ effective differs from default: ${parts.join(', ')}`)
    }
  }

  console.log('')
  console.log('Run without --dry-run to import.')
}

// ── Import into Supabase ─────────────────────────────────────────

async function importBook(filePath) {
  const absPath = resolve(ROOT, filePath)
  if (!existsSync(absPath)) {
    console.error(`Error: File not found: ${filePath}`)
    process.exit(1)
  }

  const content = readFileSync(absPath, 'utf-8')
  const result = parseBookMarkdown(content, filePath)

  if (result.errors.length > 0) {
    console.error(`Validation errors in ${filePath}:`)
    for (const err of result.errors) {
      console.error(`  - ${err}`)
    }
    process.exit(1)
  }

  const { book, chapters } = result

  if (dryRun) {
    printDryRun(book, chapters)
    return
  }

  // Load env and connect only when actually writing
  loadEnv()

  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url) {
    console.error('Error: SUPABASE_URL is not set in .env.local')
    process.exit(1)
  }
  if (!key) {
    console.error('Error: SUPABASE_SERVICE_ROLE_KEY is not set in .env.local')
    process.exit(1)
  }

  const { createClient } = await import('@supabase/supabase-js')
  const supabase = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  console.log(`Importing: "${book.title}" (${book.id})`)
  console.log(`  ${chapters.length} chapters, ${chapters.reduce((n, c) => n + c.paragraphs.length, 0)} paragraphs`)

  // 1. Upsert book
  const { error: bookErr } = await supabase
    .from('books')
    .upsert({ id: book.id, title: book.title }, { onConflict: 'id' })

  if (bookErr) throw new Error(`Book upsert failed: ${bookErr.message}`)

  // 2. Delete existing chapters (cascades to paragraphs via FK)
  const { error: delErr } = await supabase
    .from('chapters')
    .delete()
    .eq('book_id', book.id)

  if (delErr) throw new Error(`Chapter delete failed: ${delErr.message}`)

  // 3. Insert chapters
  const chapterRows = chapters.map(({ paragraphs, ...ch }) => ch)
  const { error: chErr } = await supabase.from('chapters').insert(chapterRows)
  if (chErr) throw new Error(`Chapter insert failed: ${chErr.message}`)

  // 4. Insert paragraphs
  const paragraphRows = chapters.flatMap((ch) => ch.paragraphs)
  const { error: pErr } = await supabase.from('paragraphs').insert(paragraphRows)
  if (pErr) throw new Error(`Paragraph insert failed: ${pErr.message}`)

  console.log(`Done. ${chapters.length} chapters and ${paragraphRows.length} paragraphs imported.`)
}

// ── Main ─────────────────────────────────────────────────────────

importBook(file).catch((err) => {
  console.error('Import failed:', err.message)
  process.exit(1)
})

import type { Chapter, Paragraph } from '@/types'

/**
 * Narrow union of supported chapter moods.
 * Source: paragraph.mood values seen in content (calm, focused, reflective, deep).
 * Unknown values fall back to 'calm'.
 */
export type Mood = 'calm' | 'focused' | 'reflective' | 'deep'

export type Intensity = 1 | 2 | 3

const KNOWN_MOODS: ReadonlyArray<Mood> = ['calm', 'focused', 'reflective', 'deep']

export function normalizeMood(raw: string): Mood {
  const m = raw.toLowerCase() as Mood
  return KNOWN_MOODS.includes(m) ? m : 'calm'
}

export function clampIntensity(n: number): Intensity {
  if (n <= 1) return 1
  if (n >= 3) return 3
  return 2
}

/**
 * Derived mood profile for a chapter.
 * Computed from its paragraphs — not stored, not authoritative.
 * Currently drives UI only (mood chip label, accent color, manual override).
 * Future: will drive spectral / layer-density audio parameters once clinical assets exist.
 */
export interface MoodProfile {
  mood: Mood
  intensity: Intensity
  paragraphCount: number
  /** True when there are no paragraphs to derive from — caller may suppress UI. */
  isEmpty: boolean
}

const DEFAULT_PROFILE: MoodProfile = {
  mood: 'calm',
  intensity: 1,
  paragraphCount: 0,
  isEmpty: true,
}

/**
 * Pick the dominant mood (most paragraphs sharing it) and average intensity.
 * Ties resolve to the first encountered mood — stable for ordered paragraph lists.
 */
export function deriveChapterMood(chapter: Pick<Chapter, 'paragraphs'> | undefined): MoodProfile {
  if (!chapter || chapter.paragraphs.length === 0) return DEFAULT_PROFILE

  const counts = new Map<Mood, number>()
  let intensitySum = 0

  for (const p of chapter.paragraphs as Paragraph[]) {
    const m = normalizeMood(p.mood)
    counts.set(m, (counts.get(m) ?? 0) + 1)
    intensitySum += clampIntensity(p.intensity)
  }

  let dominant: Mood = 'calm'
  let max = 0
  for (const [m, c] of counts) {
    if (c > max) {
      max = c
      dominant = m
    }
  }

  const avg = intensitySum / chapter.paragraphs.length

  return {
    mood: dominant,
    intensity: clampIntensity(Math.round(avg)),
    paragraphCount: chapter.paragraphs.length,
    isEmpty: false,
  }
}

/**
 * Declarative presets for each mood.
 * - label: display copy for the audio bar / mood chip
 * - accentColor: visual indicator (uses palette tokens via direct hex for now)
 * - baseVolume: 0..1 — prepared for future audio integration, NOT applied yet
 * - description: short explanation for tooltips / future settings UI
 */
export const MOOD_PRESETS: Record<Mood, {
  label: string
  accentColor: string
  baseVolume: number
  description: string
}> = {
  calm: {
    label: 'Calm',
    accentColor: '#A8C0A8', // soft sage
    // Stable-Volume Principle: gain is not a mood semantic channel.
    // All moods share a neutral carrier volume. Future differentiation
    // moves to spectral / filtering / layer-density, not loudness.
    baseVolume: 0.4,
    // Intended: minimal, peripheral sound presence with low spectral activity.
    // Current: neutral carrier volume only. Spectral behavior not yet implemented.
    description: 'Low cognitive friction, steady pacing.',
  },
  focused: {
    label: 'Focused',
    accentColor: '#707846', // olive
    baseVolume: 0.4,
    // Intended: stable masking layer that supports sustained analytical attention.
    // Current: neutral carrier volume only. Layer density not yet implemented.
    description: 'Sustained analytical attention.',
  },
  reflective: {
    label: 'Reflective',
    accentColor: '#8D7D67', // warm
    baseVolume: 0.4,
    // Intended: receding background that creates space for internal processing.
    // Current: neutral carrier volume only. Spectral recession not yet implemented.
    description: 'Contemplative, slower pacing.',
  },
  deep: {
    label: 'Deep',
    accentColor: '#496553', // tertiary
    baseVolume: 0.4,
    // Intended: broader spectral texture and slower modulation rate.
    // Current: neutral carrier volume only. Spatial/modulation behavior not yet implemented.
    description: 'Meditative density.',
  },
}

/**
 * Convenience: returns the mood preset for a chapter in one call.
 */
export function getChapterMoodPreset(chapter: Pick<Chapter, 'paragraphs'> | undefined) {
  const profile = deriveChapterMood(chapter)
  return { profile, preset: MOOD_PRESETS[profile.mood] }
}

/**
 * Intensity multipliers per mood.
 *
 * Currently all 1.0 — intensity does not drive gain (Stable-Volume Principle).
 * Structure preserved for future spectral implementation: intended behaviors per mood are
 * documented in MOOD_PRESETS descriptions. When clinical audio assets exist, these
 * multipliers will modulate layer density / filtering / spatial width, not loudness.
 */
// Stable-Volume Principle: intensity does not yet drive gain.
// All multipliers are 1.0 — structure preserved for future spectral implementation
// (layer density, filtering, spatial width) once clinical audio assets exist.
export const INTENSITY_VOLUME_CURVES: Record<Mood, Record<Intensity, number>> = {
  calm:       { 1: 1.0, 2: 1.0, 3: 1.0 },
  focused:    { 1: 1.0, 2: 1.0, 3: 1.0 },
  reflective: { 1: 1.0, 2: 1.0, 3: 1.0 },
  deep:       { 1: 1.0, 2: 1.0, 3: 1.0 },
}

/**
 * Compose mood baseVolume with the mood's own intensity curve into the
 * final playback volume in [0, 1]. Deterministic and easy to reason about.
 */
export function getEffectiveVolume(mood: Mood, intensity: Intensity): number {
  const base = MOOD_PRESETS[mood].baseVolume
  const factor = INTENSITY_VOLUME_CURVES[mood][intensity]
  return Math.min(1, Math.max(0, base * factor))
}

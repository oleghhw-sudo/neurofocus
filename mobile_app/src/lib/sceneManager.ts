import type { Mood, Intensity } from '@/lib/mood'
import type { Pacing } from '@/types'

/**
 * Input to the scene manager.
 *
 * Constructed by the reader from its already-resolved semantic state:
 * - mood:       effectiveMood (user override ?? stableSoundState.mood). null before
 *               the first paragraph enters view or when no signal is available.
 * - intensity:  stableSoundState.intensity, defaulting to 1 when signal is absent.
 * - reduceLoad: user cognitive load preference — selects the reduced asset/processing
 *               path when true.
 *
 * The scene manager does not know about moodOverride or raw soundState — those are
 * resolved upstream. It receives only the canonical, already-settled input.
 */
export interface SceneInput {
  mood: Mood | null
  intensity: Intensity
  reduceLoad: boolean
  /** Rhythm annotation from the current paragraph. Drives transition duration. Undefined when not yet annotated. */
  pacing?: Pacing
}

/**
 * The scene manager's output: a deterministic description of the target audio scene.
 *
 * `key` is the primary identity of the scene. The manager uses it to decide whether
 * a transition is needed — same key means no change, different key means begin transition.
 *
 * Future fields will extend this shape as real assets and mixing parameters are added:
 * - audioAssets:      { layer1?, layer2?, bed?, therapeutic? }
 * - transitionMs:     crossfade duration in milliseconds
 * - filterParams:     spectral/spatial parameters (once clinical assets exist)
 */
export interface SceneDescriptor {
  /** Stable scene identity. Format: "<mood>-<intensity>-<load>" or "none". */
  key: string
  mood: Mood | null
  intensity: Intensity
  reduceLoad: boolean
  /**
   * Target crossfade duration in milliseconds for transitioning into this scene.
   * Derived deterministically from `pacing`: slow → longer fade, fast → snappier.
   * Placeholder values — clinical tuning happens during audio design, not here.
   */
  transitionMs: number
}

/**
 * Derives a deterministic scene key from the input.
 * Same input always produces the same key — pure, no side effects.
 *
 * Examples:
 *   { mood: 'calm',      intensity: 1, reduceLoad: false } → "calm-1-normal"
 *   { mood: 'focused',   intensity: 2, reduceLoad: true  } → "focused-2-reduced"
 *   { mood: null,        intensity: 1, reduceLoad: false } → "none"
 */
export function deriveSceneKey(input: SceneInput): string {
  if (!input.mood) return 'none'
  return `${input.mood}-${input.intensity}-${input.reduceLoad ? 'reduced' : 'normal'}`
}

/**
 * Derives the crossfade duration for a scene transition from the paragraph's pacing.
 *
 * Slow pacing → text is contemplative, longer transitions feel natural.
 * Fast pacing → text is propulsive, snappier transitions avoid dragging.
 * Undefined  → unannotated content falls back to the moderate default.
 *
 * Values are placeholders. Clinical tuning happens during audio design, not here.
 */
export function deriveTransitionMs(pacing: Pacing | undefined): number {
  switch (pacing) {
    case 'slow':     return 6000
    case 'moderate': return 3000
    case 'fast':     return 1200
    default:         return 3000
  }
}

/**
 * Resolves a SceneInput into a SceneDescriptor.
 *
 * Currently handles key derivation and transition planning. Will grow to include
 * asset resolution and mixing parameters once clinical audio assets exist.
 *
 * This is the function the future useSceneManager hook will call on each
 * stableSoundState change to determine whether and how to transition.
 */
export function resolveScene(input: SceneInput): SceneDescriptor {
  return {
    key: deriveSceneKey(input),
    mood: input.mood,
    intensity: input.intensity,
    reduceLoad: input.reduceLoad,
    transitionMs: deriveTransitionMs(input.pacing),
  }
}

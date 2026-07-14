import { useEffect, useRef, useState } from 'react'
import type { Mood, Intensity } from '@/lib/mood'

export interface SoundState {
  mood: Mood
  intensity: Intensity
}

// Mood transitions require this many consecutive paragraphs of the same mood
// before the stable state commits. Filters single-paragraph anomalies.
const STABLE_PARAGRAPH_THRESHOLD = 2

/**
 * Derives a stable sound state from the raw paragraph-level signal.
 *
 * Continuity rules:
 * - isTransition: when the current paragraph is explicitly annotated as a scene
 *   boundary, the new mood commits immediately — threshold is bypassed entirely.
 * - Mood: for unmarked paragraphs, requires STABLE_PARAGRAPH_THRESHOLD consecutive
 *   same-mood paragraphs to trigger a transition. Filters single-paragraph anomalies.
 * - Intensity: updates immediately once the mood is already stable — intensity
 *   variation within a stable mood section should be responsive, not smoothed.
 * - null input: stable state is preserved. The last confirmed state persists
 *   until a new one is earned (e.g. before first scroll, or momentary null).
 */
export function useStableSoundState(
  soundState: SoundState | null,
  isTransition?: boolean,
): SoundState | null {
  const [stable, setStable] = useState<SoundState | null>(null)
  // Ref mirrors state so the effect never closes over a stale stable value.
  const stableRef = useRef<SoundState | null>(null)
  // Tracks the current candidate mood and how many consecutive paragraphs it has held.
  const pendingMood = useRef<{ mood: Mood; count: number } | null>(null)

  useEffect(() => {
    if (!soundState) return

    const incoming = soundState.mood
    const current = stableRef.current

    // Annotated transition: bypass threshold and commit immediately.
    if (isTransition) {
      stableRef.current = soundState
      setStable(soundState)
      pendingMood.current = null
      return
    }

    if (current?.mood === incoming) {
      // Mood unchanged — update intensity immediately and clear any pending candidate.
      stableRef.current = soundState
      setStable(soundState)
      pendingMood.current = null
    } else if (pendingMood.current?.mood === incoming) {
      // Candidate continues — increment and promote if threshold reached.
      const next = pendingMood.current.count + 1
      pendingMood.current = { mood: incoming, count: next }
      if (next >= STABLE_PARAGRAPH_THRESHOLD) {
        stableRef.current = soundState
        setStable(soundState)
        pendingMood.current = null
      }
    } else {
      // New candidate mood — start counting from 1.
      pendingMood.current = { mood: incoming, count: 1 }
    }
  }, [soundState, isTransition])

  return stable
}

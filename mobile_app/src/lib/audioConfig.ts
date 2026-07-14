/**
 * Centralized audio playback tuning.
 *
 * Adjusting any value here changes hook behavior without code edits elsewhere.
 *
 * Mood vocabulary (presets, intensity curves) lives in `./mood.ts` — it is
 * domain-specific and intentionally kept separate from playback mechanics.
 */
export const AUDIO_CONFIG = {
  /**
   * iOS/Android audio mode passed to expo-av's setAudioModeAsync at load time.
   * Background playback is intentionally off in the current product scope.
   */
  audioMode: {
    playsInSilentModeIOS: true,
    staysActiveInBackground: false,
  },

  /**
   * Web-only readiness wait — expo-av on web reports `isLoaded: true` before
   * the underlying HTMLAudioElement has actually fetched/decoded the media.
   */
  webAudio: {
    /** Maximum time to wait for `canplaythrough` before giving up. */
    readyTimeoutMs: 10_000,
    /**
     * HTMLAudioElement.readyState ≥ this is considered playable.
     * 3 = HAVE_FUTURE_DATA (enough data for current and a little ahead).
     */
    readyStateThreshold: 3,
  },

  /**
   * Hard bounds for any volume value the hook applies. Defensive clamp;
   * mood/intensity composition should never produce out-of-range values.
   */
  volumeRange: {
    min: 0,
    max: 1,
  },

  /**
   * Smoothing for live volume changes during playback.
   * The first post-load application snaps; subsequent changes ramp.
   */
  volumeRamp: {
    /** Total ramp duration in milliseconds. */
    durationMs: 220,
    /** Number of intermediate steps. step interval ≈ durationMs / steps. */
    steps: 11,
    /** Below this absolute amplitude difference, snap instead of ramping. */
    snapThreshold: 0.01,
  },
} as const

/** Convenience clamp helper that respects AUDIO_CONFIG.volumeRange. */
export function clampVolume(v: number): number {
  const { min, max } = AUDIO_CONFIG.volumeRange
  return Math.min(max, Math.max(min, v))
}

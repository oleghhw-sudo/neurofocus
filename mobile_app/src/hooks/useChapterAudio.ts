import { useCallback, useEffect, useRef, useState } from 'react'
import { Audio } from 'expo-av'
import type { AVPlaybackStatus } from 'expo-av'
import { Platform } from 'react-native'
import { AUDIO_CONFIG, clampVolume } from '@/lib/audioConfig'

export type AudioState = 'idle' | 'loading' | 'playing' | 'paused' | 'error'

interface ChapterAudio {
  state: AudioState
  positionMs: number
  durationMs: number
  play: () => Promise<void>
  pause: () => Promise<void>
  stop: () => Promise<void>
  /** Move playhead to a specific position. No-op if sound is not loaded. */
  seek: (positionMs: number) => Promise<void>
}

const EMPTY: ChapterAudio = {
  state: 'idle',
  positionMs: 0,
  durationMs: 0,
  play: async () => {},
  pause: async () => {},
  stop: async () => {},
  seek: async () => {},
}

/**
 * On web, expo-av's createAsync returns immediately with isLoaded: true
 * before the browser has actually fetched/decoded the audio. This helper
 * waits for the underlying HTMLAudioElement to be truly ready.
 */
function waitForWebAudioReady(
  soundObj: Audio.Sound,
  timeoutMs = AUDIO_CONFIG.webAudio.readyTimeoutMs,
): Promise<boolean> {
  if (Platform.OS !== 'web') return Promise.resolve(true)

  return new Promise((resolve) => {
    // Access the internal HTMLAudioElement. expo-av stores it as _key on web.
    const media = (soundObj as unknown as { _key: HTMLAudioElement })._key
    if (!media || !(media instanceof HTMLAudioElement)) {
      resolve(true) // Not on web or structure changed — skip check
      return
    }

    // Already ready
    if (media.readyState >= AUDIO_CONFIG.webAudio.readyStateThreshold) {
      resolve(true)
      return
    }

    const cleanup = () => {
      clearTimeout(timer)
      media.removeEventListener('canplaythrough', onReady)
      media.removeEventListener('error', onError)
    }

    const onReady = () => { cleanup(); resolve(true) }
    const onError = () => { cleanup(); resolve(false) }
    const timer = setTimeout(() => { cleanup(); resolve(false) }, timeoutMs)

    media.addEventListener('canplaythrough', onReady, { once: true })
    media.addEventListener('error', onError, { once: true })
  })
}

/**
 * Manages audio playback for a single chapter.
 * Automatically unloads when the audioUrl changes or the component unmounts.
 * Returns a no-op object when audioUrl is undefined.
 */
export function useChapterAudio(
  audioUrl: string | undefined,
  options?: {
    initialPositionMs?: number
    onPositionSave?: (positionMs: number) => void
    /** 0..1 — applied once after load. Undefined = system default. */
    volume?: number
    /**
     * Playback rate with no pitch correction (shouldCorrectPitch: false).
     * 1.0 = normal. 0.82 = Reduce Load mode: ~3 semitones down, heavier texture.
     * Does not affect loudness — complies with the Stable-Volume Principle.
     * Note: this is pitch-and-time together, not a low-pass filter. The true
     * spectral softening implementation requires pre-filtered assets or a library
     * that exposes a filter chain; this is the closest MVP available in expo-av.
     */
    rate?: number
    /**
     * Duration in ms over which to ramp the rate to its new value when it changes.
     * When undefined or 0, the rate snaps immediately (current behavior).
     * Driven by sceneTransition.transitionMs so rate easing stays in sync with
     * the scene crossfade window. Only used on the proxy path (no reduced asset).
     */
    rateTransitionMs?: number
  },
): ChapterAudio {
  const sound = useRef<Audio.Sound | null>(null)
  const loadingFor = useRef<string | null>(null)
  const loaded = useRef(false)
  const [state, setState] = useState<AudioState>('idle')
  const [positionMs, setPositionMs] = useState(options?.initialPositionMs ?? 0)
  const [durationMs, setDurationMs] = useState(0)

  const onStatus = useCallback((status: AVPlaybackStatus) => {
    if (!status.isLoaded) {
      if (loaded.current) {
        loaded.current = false
        sound.current = null
        setState('idle')
      }
      return
    }
    loaded.current = true
    setPositionMs(status.positionMillis)
    setDurationMs(status.durationMillis ?? 0)
    if (status.didJustFinish) {
      setState('idle')
      setPositionMs(0)
    }
  }, [])

  // Re-apply rate live when the option changes (e.g., Reduce Load toggle).
  // When rateTransitionMs is provided, ramps over that duration instead of snapping.
  const targetRate = options?.rate ?? 1.0
  const lastAppliedRate = useRef<number | null>(null)
  const rateRampTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  // Read transition duration from a ref so an in-flight ramp runs to completion
  // even if the scene settles (rateTransitionMs → undefined) mid-ramp.
  const rateTransitionMsRef = useRef(options?.rateTransitionMs)
  useEffect(() => { rateTransitionMsRef.current = options?.rateTransitionMs }, [options?.rateTransitionMs])

  useEffect(() => {
    if (!sound.current || !loaded.current) return
    if (lastAppliedRate.current === targetRate) return

    const startRate = lastAppliedRate.current
    const transitionMs = rateTransitionMsRef.current

    // Cancel any in-flight rate ramp before starting a new one.
    if (rateRampTimerRef.current) {
      clearInterval(rateRampTimerRef.current)
      rateRampTimerRef.current = null
    }

    // Ramp when a transition window is active and we have a known starting rate.
    // Snap on first apply (startRate === null) or when no transition is active.
    if (transitionMs && transitionMs > 0 && startRate !== null) {
      const STEPS = 20
      const stepMs = transitionMs / STEPS
      let i = 0
      rateRampTimerRef.current = setInterval(() => {
        i++
        const progress = i / STEPS
        const r = startRate + (targetRate - startRate) * progress
        if (sound.current && loaded.current) {
          sound.current.setRateAsync(r, false).catch(() => {})
        }
        lastAppliedRate.current = r
        if (i >= STEPS) {
          if (rateRampTimerRef.current) {
            clearInterval(rateRampTimerRef.current)
            rateRampTimerRef.current = null
          }
          lastAppliedRate.current = targetRate
        }
      }, stepMs)
    } else {
      sound.current.setRateAsync(targetRate, false).catch(() => {})
      lastAppliedRate.current = targetRate
    }

    return () => {
      if (rateRampTimerRef.current) {
        clearInterval(rateRampTimerRef.current)
        rateRampTimerRef.current = null
      }
    }
  }, [targetRate])

  // Re-apply volume live when the option changes (e.g., user mood override).
  // First application snaps; subsequent changes ramp over ~220 ms in 11 steps
  // so mood-cycling during playback feels quiet and intentional.
  const targetVolume = options?.volume
  const lastAppliedVolume = useRef<number | null>(null)
  const rampTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  // Fade-out on explicit stop. Stored separately so it doesn't entangle with
  // the live-update ramp.
  //   resolve()  — unblocks the awaiting stop() so its finalize block runs
  //                (used by audioUrl cleanup / unmount when sound is gone).
  //   cancel()   — unblocks AND signals stop() to skip finalize entirely
  //                (used by play() to take over without resetting state).
  const stopFadeRef = useRef<{
    timer: ReturnType<typeof setInterval>
    resolve: () => void
    cancel: () => void
  } | null>(null)

  useEffect(() => {
    if (typeof targetVolume !== 'number') return
    if (!sound.current || !loaded.current) return

    const target = clampVolume(targetVolume)
    const start = lastAppliedVolume.current

    // First apply, or trivial diff: snap.
    if (start === null || Math.abs(start - target) < AUDIO_CONFIG.volumeRamp.snapThreshold) {
      sound.current.setVolumeAsync(target).catch(() => {})
      lastAppliedVolume.current = target
      return
    }

    // Cancel any in-flight ramp before starting a new one.
    if (rampTimerRef.current) {
      clearInterval(rampTimerRef.current)
      rampTimerRef.current = null
    }

    const { durationMs, steps } = AUDIO_CONFIG.volumeRamp
    const stepMs = durationMs / steps
    let i = 0
    rampTimerRef.current = setInterval(() => {
      i++
      const progress = i / steps
      const v = clampVolume(start + (target - start) * progress)
      lastAppliedVolume.current = v
      if (sound.current && loaded.current) {
        sound.current.setVolumeAsync(v).catch(() => {})
      }
      if (i >= steps) {
        if (rampTimerRef.current) {
          clearInterval(rampTimerRef.current)
          rampTimerRef.current = null
        }
        lastAppliedVolume.current = target
      }
    }, stepMs)

    return () => {
      if (rampTimerRef.current) {
        clearInterval(rampTimerRef.current)
        rampTimerRef.current = null
      }
    }
  }, [targetVolume])

  // Save position + unload whenever audioUrl changes or on unmount
  useEffect(() => {
    return () => {
      // Save current position before unloading
      const s = sound.current
      if (s && loaded.current && options?.onPositionSave) {
        s.getStatusAsync()
          .then((status) => {
            if (status.isLoaded) {
              options.onPositionSave!(status.positionMillis)
            }
          })
          .catch(() => {})
      }
      loadingFor.current = null
      loaded.current = false
      sound.current = null
      // Reset volume ramp state so next chapter snaps to its initial volume
      // instead of fading from the previous chapter's level.
      if (rampTimerRef.current) {
        clearInterval(rampTimerRef.current)
        rampTimerRef.current = null
      }
      // Cancel any in-flight rate ramp — new chapter will snap to its initial rate.
      if (rateRampTimerRef.current) {
        clearInterval(rateRampTimerRef.current)
        rateRampTimerRef.current = null
      }
      // Unblock any awaiting stop-fade so its promise resolves before the
      // sound is unloaded. Finalize block in stop() will then no-op safely.
      if (stopFadeRef.current) {
        clearInterval(stopFadeRef.current.timer)
        stopFadeRef.current.resolve()
        stopFadeRef.current = null
      }
      lastAppliedVolume.current = null
      lastAppliedRate.current = null
      setState('idle')
      setPositionMs(0)
      setDurationMs(0)
      s?.unloadAsync()
    }
  }, [audioUrl])

  const ensureLoaded = useCallback(async (): Promise<boolean> => {
    if (!audioUrl) return false

    // Already loaded for this URL
    if (sound.current && loaded.current) return true

    // Already loading for this URL — don't double-load
    if (loadingFor.current === audioUrl) return false

    loadingFor.current = audioUrl
    loaded.current = false
    setState('loading')

    try {
      await Audio.setAudioModeAsync(AUDIO_CONFIG.audioMode)

      const { sound: s, status } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: false },
        onStatus,
      )

      // If the URL changed while we were loading, discard this sound
      if (loadingFor.current !== audioUrl) {
        s.unloadAsync()
        return false
      }

      // On web, createAsync reports isLoaded: true before the browser
      // has actually fetched the audio. Wait for real readiness.
      const webReady = await waitForWebAudioReady(s)
      if (!webReady) {
        console.warn('[useChapterAudio] Audio source not playable:', audioUrl)
        s.unloadAsync()
        if (loadingFor.current === audioUrl) {
          loadingFor.current = null
          setState('error')
        }
        return false
      }

      // Re-check after async wait — URL may have changed
      if (loadingFor.current !== audioUrl) {
        s.unloadAsync()
        return false
      }

      // Check if the sound actually loaded successfully
      if (!status.isLoaded) {
        console.warn('[useChapterAudio] Sound created but not loaded:', audioUrl)
        s.unloadAsync()
        loadingFor.current = null
        setState('error')
        return false
      }

      sound.current = s
      loaded.current = true

      // Apply initial volume (mood-driven baseVolume) if provided.
      // Best-effort — failure should never block playback.
      if (typeof options?.volume === 'number') {
        const v = clampVolume(options.volume)
        try {
          await s.setVolumeAsync(v)
        } catch {
          // ignore — volume is non-critical
        }
        // Seed the ramp baseline so the first live change ramps from here
        // instead of snapping (which would defeat the smoothing).
        lastAppliedVolume.current = v
      }

      // Restore saved position if provided
      if (options?.initialPositionMs && options.initialPositionMs > 0) {
        try {
          await s.setPositionAsync(options.initialPositionMs)
        } catch {
          // ignore — position restore is best-effort
        }
      }

      // Apply initial rate (e.g., Reduce Load mode active when chapter loads).
      const initialRate = options?.rate ?? 1.0
      if (initialRate !== 1.0) {
        try {
          await s.setRateAsync(initialRate, false)
        } catch {
          // ignore — rate is best-effort
        }
      }
      lastAppliedRate.current = initialRate

      return true
    } catch (err) {
      console.warn('[useChapterAudio] Failed to load audio:', audioUrl, err)
      if (loadingFor.current === audioUrl) {
        loadingFor.current = null
        loaded.current = false
        setState('error')
      }
      return false
    }
  }, [audioUrl, onStatus])

  const play = useCallback(async () => {
    // If a stop fade is in flight, take it over: cancel the timer, signal
    // stop()'s finalize to skip, and restore volume to the live target so
    // the fade's volume decrease doesn't carry into the resumed playback.
    if (stopFadeRef.current) {
      const handle = stopFadeRef.current
      stopFadeRef.current = null
      clearInterval(handle.timer)
      handle.cancel()
      if (typeof options?.volume === 'number' && sound.current && loaded.current) {
        const v = clampVolume(options.volume)
        try {
          await sound.current.setVolumeAsync(v)
        } catch {
          // ignore — volume restore is best-effort
        }
        lastAppliedVolume.current = v
      }
    }

    if (!(await ensureLoaded())) return
    if (!sound.current || !loaded.current) return
    try {
      await sound.current.playAsync()
      setState('playing')
    } catch {
      loaded.current = false
      sound.current = null
      setState('idle')
    }
  }, [ensureLoaded, options])

  const pause = useCallback(async () => {
    // If a stop fade is in flight, take it over so pause semantics win.
    // stop()'s finalize is skipped; the user's pause + saved-position writes
    // are preserved.
    if (stopFadeRef.current) {
      const handle = stopFadeRef.current
      stopFadeRef.current = null
      clearInterval(handle.timer)
      handle.cancel()
      // Restore volume to the live target so the paused state isn't silent
      // and a later play() resumes at the right level.
      if (typeof options?.volume === 'number' && sound.current && loaded.current) {
        const v = clampVolume(options.volume)
        try {
          await sound.current.setVolumeAsync(v)
        } catch {
          // ignore — volume restore is best-effort
        }
        lastAppliedVolume.current = v
      }
    }

    if (!sound.current || !loaded.current) return
    try {
      const status = await sound.current.getStatusAsync()
      await sound.current.pauseAsync()
      setState('paused')
      if (status.isLoaded && options?.onPositionSave) {
        options.onPositionSave(status.positionMillis)
      }
    } catch {
      setState('idle')
    }
  }, [options])

  const stop = useCallback(async () => {
    if (!sound.current || !loaded.current) return

    // Cancel any in-flight live-update ramp so it doesn't fight the fade-out.
    if (rampTimerRef.current) {
      clearInterval(rampTimerRef.current)
      rampTimerRef.current = null
    }
    // Cancel any prior stop fade (rapid double-stop).
    if (stopFadeRef.current) {
      clearInterval(stopFadeRef.current.timer)
      stopFadeRef.current.resolve()
      stopFadeRef.current = null
    }

    const startVolume = lastAppliedVolume.current
    // Volume to restore after stop so the next `play()` starts at the right
    // level (the sound stays loaded between stop and next play).
    const restoreVolume = startVolume ?? 0

    // Captured by the Promise body. Flipped only via stopFadeRef.cancel(),
    // i.e. when play() takes over mid-fade. Tells us to skip the finalize.
    let cancelled = false

    // Fade out only when there's a meaningful starting volume.
    if (
      startVolume !== null &&
      startVolume >= AUDIO_CONFIG.volumeRamp.snapThreshold
    ) {
      await new Promise<void>((resolve) => {
        const { durationMs, steps } = AUDIO_CONFIG.volumeRamp
        const stepMs = durationMs / steps
        let i = 0
        const timer = setInterval(() => {
          i++
          const v = clampVolume(startVolume * (1 - i / steps))
          lastAppliedVolume.current = v
          if (sound.current && loaded.current) {
            sound.current.setVolumeAsync(v).catch(() => {})
          }
          if (i >= steps) {
            if (stopFadeRef.current) {
              clearInterval(stopFadeRef.current.timer)
              stopFadeRef.current = null
            }
            resolve()
          }
        }, stepMs)
        stopFadeRef.current = {
          timer,
          resolve,
          cancel: () => {
            cancelled = true
            resolve()
          },
        }
      })
    }

    // play() took over — skip finalize so its state writes win.
    if (cancelled) return

    // Finalize stop. Restore volume so the next play() starts at level —
    // the sound is not unloaded by stop().
    if (sound.current && loaded.current) {
      try {
        await sound.current.stopAsync()
        await sound.current.setPositionAsync(0)
        await sound.current.setVolumeAsync(clampVolume(restoreVolume))
      } catch {
        // ignore — sound may already be unloaded
      }
      lastAppliedVolume.current = restoreVolume
    }

    // Clear saved position on explicit stop (user intent = restart next time)
    if (options?.onPositionSave) {
      options.onPositionSave(0)
    }
    setState('idle')
    setPositionMs(0)
  }, [options])

  const seek = useCallback(async (targetMs: number) => {
    if (!sound.current || !loaded.current) return
    if (!Number.isFinite(targetMs)) return
    // Clamp to [0, duration]. If duration unknown (0), allow forward seek up to target.
    const clamped = durationMs > 0
      ? Math.max(0, Math.min(durationMs, targetMs))
      : Math.max(0, targetMs)
    try {
      await sound.current.setPositionAsync(clamped)
      setPositionMs(clamped)
      // Persist new position immediately so a chapter switch right after seek
      // doesn't lose it before onStatus fires.
      if (options?.onPositionSave) {
        options.onPositionSave(clamped)
      }
    } catch {
      // ignore — seek is best-effort
    }
  }, [durationMs, options])

  if (!audioUrl) return EMPTY

  return { state, positionMs, durationMs, play, pause, stop, seek }
}

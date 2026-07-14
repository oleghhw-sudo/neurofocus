import { useEffect, useRef, useState } from 'react'
import { Audio } from 'expo-av'
import { AUDIO_CONFIG, clampVolume } from '@/lib/audioConfig'
import { MOOD_PRESETS, type Mood } from '@/lib/mood'
import { getSceneAssetUrl } from '@/lib/sceneAssets'

export type SceneAudioState = 'idle' | 'loading' | 'playing' | 'transitioning'

const STEPS = 20

/**
 * Linearly ramps a sound's volume from `from` to `to` over `durationMs`.
 * Returns the interval handle so the caller can cancel mid-ramp.
 */
function ramp(
  sound: Audio.Sound,
  from: number,
  to: number,
  durationMs: number,
  onDone?: () => void,
): ReturnType<typeof setInterval> {
  const stepMs = Math.max(16, durationMs / STEPS)
  let step = 0
  const timer = setInterval(() => {
    step++
    const v = clampVolume(from + (to - from) * (step / STEPS))
    sound.setVolumeAsync(v).catch(() => {})
    if (step >= STEPS) {
      clearInterval(timer)
      onDone?.()
    }
  }, stepMs)
  return timer
}

/**
 * Autonomous scene-audio layer driven by mood and transition timing.
 *
 * Manages two Audio.Sound slots: one playing, one fading out during crossfades.
 * Sounds loop continuously. Volume stays at baseVolume (0.4) per Stable-Volume Principle.
 *
 * Usage: call with sceneDescriptor.mood and sceneDescriptor.transitionMs.
 * The hook starts, crossfades, and stops autonomously — no manual play/pause.
 */
export function useSceneAudio(
  mood: Mood | null,
  transitionMs: number,
): { state: SceneAudioState } {
  const [state, setState] = useState<SceneAudioState>('idle')

  // Active slot: currently playing sound and its in-flight fade-in ramp.
  const activeSound = useRef<Audio.Sound | null>(null)
  const activeMood = useRef<Mood | null>(null)
  const activeRamp = useRef<ReturnType<typeof setInterval> | null>(null)

  // Fading slot: the previous sound being faded out during a crossfade.
  const fadingSound = useRef<Audio.Sound | null>(null)
  const fadingRamp = useRef<ReturnType<typeof setInterval> | null>(null)

  // Which mood load is in-flight — lets async completions detect staleness.
  const pendingMood = useRef<Mood | null>(null)

  // Stable transitionMs ref so async load completions use the current value.
  const transitionMsRef = useRef(transitionMs)
  useEffect(() => { transitionMsRef.current = transitionMs }, [transitionMs])

  useEffect(() => {
    if (mood === activeMood.current) return

    const incoming = mood
    const ms = transitionMsRef.current

    // Kill the fading slot — new transition supersedes it.
    if (fadingRamp.current) { clearInterval(fadingRamp.current); fadingRamp.current = null }
    if (fadingSound.current) { fadingSound.current.unloadAsync().catch(() => {}); fadingSound.current = null }

    // Move the active sound to the fading slot and start its fade-out.
    if (activeSound.current) {
      const prevSound = activeSound.current
      const prevVolume = MOOD_PRESETS[activeMood.current!].baseVolume
      if (activeRamp.current) { clearInterval(activeRamp.current); activeRamp.current = null }
      activeSound.current = null

      fadingSound.current = prevSound
      fadingRamp.current = ramp(prevSound, prevVolume, 0, ms, () => {
        fadingRamp.current = null
        if (fadingSound.current === prevSound) {
          prevSound.unloadAsync().catch(() => {})
          fadingSound.current = null
        }
        if (incoming === null) setState('idle')
      })

      if (incoming !== null) setState('transitioning')
    }

    activeMood.current = incoming
    pendingMood.current = incoming

    if (incoming === null) {
      if (!fadingSound.current) setState('idle')
      return
    }

    setState('loading')

    const url = getSceneAssetUrl(incoming)
    const targetVolume = MOOD_PRESETS[incoming].baseVolume

    if (__DEV__) {
      console.log(`[useSceneAudio] loading: ${incoming} (${ms}ms fade)`)
    }

    Audio.setAudioModeAsync(AUDIO_CONFIG.audioMode)
      .then(() =>
        Audio.Sound.createAsync(
          { uri: url },
          { shouldPlay: true, isLooping: true, volume: 0 },
        ),
      )
      .then(({ sound }) => {
        if (pendingMood.current !== incoming) {
          // Mood changed while loading — discard this sound.
          sound.unloadAsync().catch(() => {})
          return
        }
        activeSound.current = sound
        setState(fadingSound.current ? 'transitioning' : 'playing')

        activeRamp.current = ramp(sound, 0, targetVolume, transitionMsRef.current, () => {
          activeRamp.current = null
          setState('playing')
          if (__DEV__) {
            console.log(`[useSceneAudio] playing: ${incoming}`)
          }
        })
      })
      .catch((err) => {
        if (__DEV__) console.warn('[useSceneAudio] load failed:', incoming, err)
        if (pendingMood.current === incoming) {
          pendingMood.current = null
          activeMood.current = null
          setState('idle')
        }
      })
  }, [mood])

  // Cancel all audio on unmount.
  useEffect(() => {
    return () => {
      pendingMood.current = null
      activeMood.current = null
      if (activeRamp.current) { clearInterval(activeRamp.current); activeRamp.current = null }
      if (fadingRamp.current) { clearInterval(fadingRamp.current); fadingRamp.current = null }
      activeSound.current?.unloadAsync().catch(() => {})
      fadingSound.current?.unloadAsync().catch(() => {})
      activeSound.current = null
      fadingSound.current = null
    }
  }, [])

  return { state }
}

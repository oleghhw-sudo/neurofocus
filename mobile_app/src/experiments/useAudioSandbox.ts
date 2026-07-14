import { useCallback, useEffect, useRef, useState } from 'react'
import { Audio } from 'expo-av'
import type { AVPlaybackStatus } from 'expo-av'

export type PlaybackState = 'idle' | 'loading' | 'playing' | 'paused' | 'error'

interface AudioSandbox {
  state: PlaybackState
  positionMs: number
  durationMs: number
  error: string | null
  play: () => Promise<void>
  pause: () => Promise<void>
  stop: () => Promise<void>
}

// Public domain sample — short ambient tone
const SAMPLE_URI =
  'https://cdn.freesound.org/previews/612/612095_5674468-lq.mp3'

export function useAudioSandbox(): AudioSandbox {
  const sound = useRef<Audio.Sound | null>(null)
  const [state, setState] = useState<PlaybackState>('idle')
  const [positionMs, setPositionMs] = useState(0)
  const [durationMs, setDurationMs] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const onStatus = useCallback((status: AVPlaybackStatus) => {
    if (!status.isLoaded) {
      if (status.error) {
        setError(status.error)
        setState('error')
      }
      return
    }
    setPositionMs(status.positionMillis)
    setDurationMs(status.durationMillis ?? 0)
    if (status.didJustFinish) {
      setState('idle')
    }
  }, [])

  useEffect(() => {
    return () => {
      sound.current?.unloadAsync()
    }
  }, [])

  const ensureLoaded = useCallback(async () => {
    if (sound.current) return

    setState('loading')
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
    })

    const { sound: s } = await Audio.Sound.createAsync(
      { uri: SAMPLE_URI },
      { shouldPlay: false },
      onStatus,
    )
    sound.current = s
  }, [onStatus])

  const play = useCallback(async () => {
    try {
      await ensureLoaded()
      await sound.current?.playAsync()
      setState('playing')
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setState('error')
    }
  }, [ensureLoaded])

  const pause = useCallback(async () => {
    try {
      await sound.current?.pauseAsync()
      setState('paused')
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setState('error')
    }
  }, [])

  const stop = useCallback(async () => {
    try {
      await sound.current?.stopAsync()
      await sound.current?.setPositionAsync(0)
      setState('idle')
      setPositionMs(0)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setState('error')
    }
  }, [])

  return { state, positionMs, durationMs, error, play, pause, stop }
}

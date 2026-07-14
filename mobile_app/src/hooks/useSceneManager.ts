import { useEffect, useRef, useState } from 'react'
import type { SceneDescriptor } from '@/lib/sceneManager'

/**
 * Describes an in-flight scene transition.
 * Present only during the crossfade window; null when the scene is settled.
 */
export interface SceneTransition {
  from: string
  to: string
  transitionMs: number
  startedAt: number
}

/**
 * Manages the scene transition lifecycle driven by a live SceneDescriptor.
 *
 * Responsibilities:
 * - Detects when descriptor.key changes (actual scene change vs. no-op same-key update).
 * - Opens a transition window of descriptor.transitionMs duration.
 * - After the window closes, commits the new scene key as activeKey.
 * - Cancels any in-flight transition if a second key change arrives mid-window.
 *
 * Currently does not control audio — the transition object is the signal a future
 * audio crossfade layer will use. The lifecycle is fully wired and observable now.
 *
 * Returns:
 * - activeKey:  the current committed scene key. Lags behind descriptor.key during
 *               a transition — this is intentional: it represents what is actually
 *               playing, not what should eventually play.
 * - transition: non-null while a scene change is in progress, null when settled.
 */
export function useSceneManager(descriptor: SceneDescriptor): {
  activeKey: string
  transition: SceneTransition | null
} {
  const [activeKey, setActiveKey] = useState(descriptor.key)
  const [transition, setTransition] = useState<SceneTransition | null>(null)
  // Tracks the key we are transitioning toward so mid-flight changes can be detected.
  const pendingKeyRef = useRef(descriptor.key)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const incoming = descriptor.key

    // Same key — scene unchanged, no-op.
    if (incoming === pendingKeyRef.current) return

    // Cancel any in-flight transition before starting a new one.
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }

    const t: SceneTransition = {
      from: pendingKeyRef.current,
      to: incoming,
      transitionMs: descriptor.transitionMs,
      startedAt: Date.now(),
    }

    pendingKeyRef.current = incoming
    setTransition(t)

    if (__DEV__) {
      console.log(`[useSceneManager] ${t.from} → ${t.to} (${t.transitionMs}ms)`)
    }

    timerRef.current = setTimeout(() => {
      setActiveKey(incoming)
      setTransition(null)
      timerRef.current = null
      if (__DEV__) {
        console.log(`[useSceneManager] committed: ${incoming}`)
      }
    }, descriptor.transitionMs)
  }, [descriptor.key, descriptor.transitionMs])

  // Cancel any pending timer on unmount.
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current)
    }
  }, [])

  return { activeKey, transition }
}

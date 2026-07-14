import type { Mood } from '@/lib/mood'

/**
 * Loopable audio asset URL per mood family.
 *
 * Current values are publicly hosted placeholder tracks used to prove the crossfade
 * mechanism. Replace with real therapeutic assets before shipping. Clinical targets:
 *   calm:       minimal spectral activity, slow modulation, low cognitive load
 *   focused:    stable masking layer, supports sustained analytical attention
 *   reflective: receding background, creates space for internal processing
 *   deep:       broader spectral texture, slower modulation rate, meditative density
 */
export const SCENE_ASSET_URLS: Record<Mood, string> = {
  calm:       'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  focused:    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  reflective: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  deep:       'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
}

export function getSceneAssetUrl(mood: Mood): string {
  return SCENE_ASSET_URLS[mood]
}

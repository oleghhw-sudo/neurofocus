import { Platform } from 'react-native'
import type { StateStorage } from 'zustand/middleware'

/**
 * Platform-safe storage for Zustand persist middleware.
 * - Native: AsyncStorage
 * - Web (browser): localStorage
 * - SSR / Node: no-op (prevents "window is not defined" crash)
 */

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
}

const webStorage: StateStorage =
  typeof window !== 'undefined' && window.localStorage
    ? {
        getItem: (name) => window.localStorage.getItem(name),
        setItem: (name, value) => window.localStorage.setItem(name, value),
        removeItem: (name) => window.localStorage.removeItem(name),
      }
    : noopStorage

let _nativeStorage: StateStorage | null = null

function getNativeStorage(): StateStorage {
  if (!_nativeStorage) {
    // Lazy require so AsyncStorage is never imported on web/SSR
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const AsyncStorage = require('@react-native-async-storage/async-storage').default
    _nativeStorage = {
      getItem: (name) => AsyncStorage.getItem(name),
      setItem: (name, value) => AsyncStorage.setItem(name, value),
      removeItem: (name) => AsyncStorage.removeItem(name),
    }
  }
  return _nativeStorage
}

export function getPlatformStorage(): StateStorage {
  if (Platform.OS === 'web') return webStorage
  return getNativeStorage()
}

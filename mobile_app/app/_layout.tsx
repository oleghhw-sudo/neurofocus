import { useEffect } from 'react'
import { Stack } from 'expo-router'
import { useAuthStore } from '@/store/authSlice'

export default function RootLayout() {
  const bootstrap = useAuthStore((s) => s.bootstrap)

  useEffect(() => {
    bootstrap()
  }, [bootstrap])

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="library" />
      <Stack.Screen name="reader" />
      <Stack.Screen name="audio-sandbox" />
    </Stack>
  )
}

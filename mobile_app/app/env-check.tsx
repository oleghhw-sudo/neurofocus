import { Text, View } from 'react-native'

export default function EnvCheckScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12 }}>
      <Text>URL: {String(process.env.EXPO_PUBLIC_SUPABASE_URL)}</Text>
      <Text>KEY PRESENT: {String(!!process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY)}</Text>
    </View>
  )
}

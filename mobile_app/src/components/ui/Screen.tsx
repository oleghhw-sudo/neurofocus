import type { PropsWithChildren } from 'react'
import { SafeAreaView, View } from 'react-native'
import { colors, spacing } from '@/theme/tokens'

export function Screen({ children }: PropsWithChildren) {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.surface,
      }}
    >
      <View
        style={{
          flex: 1,
          paddingHorizontal: spacing.xl,
          paddingTop: spacing.xl,
          paddingBottom: spacing.lg,
        }}
      >
        {children}
      </View>
    </SafeAreaView>
  )
}

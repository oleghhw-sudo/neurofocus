import type { PropsWithChildren } from 'react'
import { View, type ViewStyle } from 'react-native'
import { colors, radius, spacing } from '@/theme/tokens'

interface SurfaceCardProps extends PropsWithChildren {
  style?: ViewStyle
}

export function SurfaceCard({ children, style }: SurfaceCardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: colors.surfaceCard,
          borderRadius: radius.lg,
          padding: spacing.xl,
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}

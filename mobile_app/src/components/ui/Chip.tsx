import { Pressable, Text } from 'react-native'
import { colors, radius, spacing, typography } from '@/theme/tokens'

interface ChipProps {
  label: string
  active?: boolean
  onPress?: () => void
}

export function Chip({ label, active = false, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        minHeight: 36,
        borderRadius: radius.pill,
        paddingHorizontal: spacing.lg,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: active ? colors.oliveSoft : colors.surfaceSoft,
      }}
    >
      <Text
        style={{
          color: colors.textPrimary,
          fontSize: typography.bodySm,
          fontWeight: active ? '600' : '500',
        }}
      >
        {label}
      </Text>
    </Pressable>
  )
}

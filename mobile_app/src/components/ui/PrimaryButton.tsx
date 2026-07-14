import { Pressable, Text } from 'react-native'
import { colors, radius, spacing, typography } from '@/theme/tokens'

interface PrimaryButtonProps {
  title: string
  onPress?: () => void
}

export function PrimaryButton({ title, onPress }: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        minHeight: 56,
        borderRadius: radius.pill,
        paddingHorizontal: spacing.xl,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.olive,
      }}
    >
      <Text
        style={{
          color: colors.white,
          fontSize: typography.bodyMd,
          fontWeight: '600',
        }}
      >
        {title}
      </Text>
    </Pressable>
  )
}

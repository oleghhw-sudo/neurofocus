import { View } from 'react-native'
import { BodyText } from '@/components/ui/BodyText'
import { Heading } from '@/components/ui/Heading'
import { colors, radius, spacing } from '@/theme/tokens'

interface BottomPlayerBarProps {
  title: string
  subtitle: string
}

export function BottomPlayerBar({
  title,
  subtitle,
}: BottomPlayerBarProps) {
  return (
    <View
      style={{
        backgroundColor: 'rgba(255,255,255,0.72)',
        borderRadius: radius.xl,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.lg,
      }}
    >
      <BodyText
        variant="label"
        style={{
          marginBottom: spacing.xs,
          color: colors.accentWarm,
        }}
      >
        Now reading
      </BodyText>

      <Heading
        variant="title"
        style={{
          marginBottom: spacing.xs,
          fontSize: 18,
          lineHeight: 24,
        }}
      >
        {title}
      </Heading>

      <BodyText variant="meta" style={{ color: colors.textSecondary }}>
        {subtitle}
      </BodyText>
    </View>
  )
}

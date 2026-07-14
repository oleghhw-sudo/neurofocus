import { Text, type TextProps } from 'react-native'
import { colors, typography } from '@/theme/tokens'

type BodyVariant = 'body' | 'meta' | 'label'

interface BodyTextProps extends TextProps {
  variant?: BodyVariant
  children: React.ReactNode
}

export function BodyText({
  variant = 'body',
  style,
  children,
  ...props
}: BodyTextProps) {
  const variantStyle =
    variant === 'label'
      ? {
          fontSize: typography.labelSm,
          lineHeight: 16,
          letterSpacing: 1.2,
          textTransform: 'uppercase' as const,
        }
      : variant === 'meta'
        ? {
            fontSize: typography.bodySm,
            lineHeight: 20,
          }
        : {
            fontSize: typography.bodyMd,
            lineHeight: 26,
          }

  return (
    <Text
      {...props}
      style={[
        {
          color: variant === 'meta' ? colors.textMuted : colors.textSecondary,
        },
        variantStyle,
        style,
      ]}
    >
      {children}
    </Text>
  )
}

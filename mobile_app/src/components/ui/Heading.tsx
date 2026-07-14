import { Text, type TextProps } from 'react-native'
import { colors, typography } from '@/theme/tokens'

type HeadingVariant = 'display' | 'headline' | 'title'

interface HeadingProps extends TextProps {
  variant?: HeadingVariant
  children: React.ReactNode
}

export function Heading({
  variant = 'headline',
  style,
  children,
  ...props
}: HeadingProps) {
  const variantStyle =
    variant === 'display'
      ? {
          fontSize: typography.displayMd,
          lineHeight: 46,
        }
      : variant === 'title'
        ? {
            fontSize: typography.headlineMd,
            lineHeight: 30,
          }
        : {
            fontSize: typography.headlineLg,
            lineHeight: 38,
          }

  return (
    <Text
      {...props}
      style={[
        {
          fontFamily: 'Parastoo',
          color: colors.textPrimary,
          letterSpacing: -0.4,
        },
        variantStyle,
        style,
      ]}
    >
      {children}
    </Text>
  )
}

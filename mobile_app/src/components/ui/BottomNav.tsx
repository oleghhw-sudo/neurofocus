import { View } from 'react-native'
import { BodyText } from '@/components/ui/BodyText'
import { colors, radius, spacing } from '@/theme/tokens'

const items = [
  { label: 'Library', active: false },
  { label: 'Explore', active: false },
  { label: 'Focus', active: true },
  { label: 'Import', active: false },
  { label: 'Profile', active: false },
]

export function BottomNav() {
  return (
    <View
      style={{
        backgroundColor: 'rgba(255,255,255,0.72)',
        borderRadius: radius.xl,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      {items.map((item) => (
        <View
          key={item.label}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 52,
            gap: 4,
          }}
        >
          <View
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              backgroundColor: item.active ? colors.textPrimary : colors.surfaceMuted,
            }}
          />
          <BodyText
            variant="label"
            style={{
              fontSize: 10,
              lineHeight: 12,
              color: item.active ? colors.textPrimary : colors.textMuted,
              letterSpacing: 0.8,
            }}
          >
            {item.label}
          </BodyText>
        </View>
      ))}
    </View>
  )
}

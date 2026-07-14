import type { ReactNode } from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'

interface ButtonProps {
  title: string
  onPress?: () => void
  rightSlot?: ReactNode
}

export function Button({ title, onPress, rightSlot }: ButtonProps) {
  return (
    <Pressable onPress={onPress} style={styles.button}>
      <Text style={styles.title}>{title}</Text>
      {rightSlot}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4F46E5',
    flexDirection: 'row',
    gap: 8,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
})

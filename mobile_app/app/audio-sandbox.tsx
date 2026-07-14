import { View } from 'react-native'
import { router } from 'expo-router'

import { BodyText } from '@/components/ui/BodyText'
import { Heading } from '@/components/ui/Heading'
import { PrimaryButton } from '@/components/ui/PrimaryButton'
import { Screen } from '@/components/ui/Screen'
import { useAudioSandbox } from '@/experiments/useAudioSandbox'
import { colors, spacing } from '@/theme/tokens'

function formatTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000)
  const min = Math.floor(totalSec / 60)
  const sec = totalSec % 60
  return `${min}:${sec.toString().padStart(2, '0')}`
}

export default function AudioSandboxScreen() {
  const { state, positionMs, durationMs, error, play, pause, stop } =
    useAudioSandbox()

  return (
    <Screen>
      <View style={{ flex: 1 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: spacing.xxl,
          }}
        >
          <BodyText variant="label" style={{ color: colors.accentWarm }}>
            Audio Sandbox
          </BodyText>
          <BodyText
            variant="meta"
            style={{ color: colors.textMuted }}
            onPress={() => router.back()}
          >
            Close
          </BodyText>
        </View>

        <Heading
          variant="headline"
          style={{ marginBottom: spacing.xxxl, maxWidth: '88%' }}
        >
          Isolated audio experiment
        </Heading>

        <BodyText style={{ marginBottom: spacing.xl, color: colors.textSecondary }}>
          This sandbox tests basic audio playback using expo-av. It is not
          connected to the reader or any production flow.
        </BodyText>

        {/* Status */}
        <View
          style={{
            backgroundColor: colors.surfaceSoft,
            borderRadius: 28,
            padding: spacing.xl,
            marginBottom: spacing.xl,
          }}
        >
          <BodyText variant="label" style={{ color: colors.textMuted, marginBottom: spacing.sm }}>
            State
          </BodyText>
          <Heading variant="title" style={{ marginBottom: spacing.md }}>
            {state}
          </Heading>

          <BodyText variant="meta" style={{ color: colors.textMuted }}>
            {formatTime(positionMs)} / {formatTime(durationMs)}
          </BodyText>

          {/* Progress bar */}
          <View
            style={{
              height: 2,
              backgroundColor: colors.surfaceMuted,
              borderRadius: 1,
              marginTop: spacing.md,
            }}
          >
            <View
              style={{
                height: 2,
                width: `${durationMs > 0 ? Math.round((positionMs / durationMs) * 100) : 0}%`,
                backgroundColor: colors.olive,
                borderRadius: 1,
              }}
            />
          </View>
        </View>

        {/* Error */}
        {error && (
          <BodyText
            style={{
              marginBottom: spacing.xl,
              color: '#a33',
            }}
          >
            Error: {error}
          </BodyText>
        )}

        {/* Controls */}
        <View style={{ gap: spacing.md }}>
          {state !== 'playing' ? (
            <PrimaryButton
              title={state === 'loading' ? 'Loading...' : 'Play'}
              onPress={play}
            />
          ) : (
            <PrimaryButton title="Pause" onPress={pause} />
          )}
          {(state === 'playing' || state === 'paused') && (
            <PrimaryButton title="Stop" onPress={stop} />
          )}
        </View>
      </View>
    </Screen>
  )
}

import { useState } from 'react'
import { Alert, TextInput, View } from 'react-native'
import { router } from 'expo-router'

import { BodyText } from '@/components/ui/BodyText'
import { Heading } from '@/components/ui/Heading'
import { PrimaryButton } from '@/components/ui/PrimaryButton'
import { Screen } from '@/components/ui/Screen'
import { SurfaceCard } from '@/components/ui/SurfaceCard'
import { signIn, signUp } from '@/repositories/authRepository'
import { colors, radius, spacing } from '@/theme/tokens'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignIn = async () => {
    if (loading) return

    try {
      setLoading(true)
      const { data, error } = await signIn(email.trim(), password)

      console.log('SIGN IN DATA:', data)
      console.log('SIGN IN ERROR:', error)

      if (error) {
        Alert.alert('Sign In Error', `${error.message}`)
        return
      }

      router.replace('/')
    } finally {
      setLoading(false)
    }
  }

  const handleSignUp = async () => {
    if (loading) return

    try {
      setLoading(true)
      const { data, error } = await signUp(email.trim(), password)

      console.log('SIGN UP DATA:', data)
      console.log('SIGN UP ERROR:', error)

      if (error) {
        Alert.alert('Sign Up Error', `${error.message}`)
        return
      }

      Alert.alert('Success', 'Check your email to confirm registration.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Screen>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View
          style={{
            width: '100%',
            maxWidth: 390,
          }}
        >
          <BodyText
            variant="label"
            style={{
              marginBottom: spacing.lg,
              color: colors.accentWarm,
            }}
          >
            NeuroFocus
          </BodyText>

          <Heading
            variant="display"
            style={{
              marginBottom: spacing.xl,
              fontSize: 34,
              lineHeight: 42,
              maxWidth: '82%',
            }}
          >
            Enter the quiet of the text
          </Heading>

          <BodyText
            style={{
              marginBottom: spacing.xxxl,
              maxWidth: '78%',
            }}
          >
            Use your email to sign in or create an account. This is the first
            real auth layer powered by Supabase.
          </BodyText>

          <SurfaceCard
            style={{
              backgroundColor: colors.surfaceSoft,
              padding: 24,
              marginBottom: spacing.xl,
            }}
          >
            <BodyText
              variant="label"
              style={{
                marginBottom: spacing.sm,
                color: colors.accentWarm,
              }}
            >
              Login
            </BodyText>

            <Heading
              variant="headline"
              style={{
                marginBottom: spacing.lg,
                fontSize: 26,
                lineHeight: 34,
              }}
            >
              Continue your focus session
            </Heading>

            <TextInput
              placeholder="Email"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
              style={{
                minHeight: 54,
                borderRadius: radius.lg,
                paddingHorizontal: spacing.lg,
                backgroundColor: colors.surface,
                marginBottom: spacing.md,
                color: colors.textPrimary,
              }}
              placeholderTextColor={colors.textMuted}
            />

            <TextInput
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!loading}
              style={{
                minHeight: 54,
                borderRadius: radius.lg,
                paddingHorizontal: spacing.lg,
                backgroundColor: colors.surface,
                marginBottom: spacing.lg,
                color: colors.textPrimary,
              }}
              placeholderTextColor={colors.textMuted}
            />

            <View style={{ gap: spacing.md }}>
              <PrimaryButton title={loading ? 'Loading...' : 'Sign In'} onPress={handleSignIn} />
              <PrimaryButton title={loading ? 'Loading...' : 'Create Account'} onPress={handleSignUp} />
            </View>
          </SurfaceCard>
        </View>
      </View>
    </Screen>
  )
}

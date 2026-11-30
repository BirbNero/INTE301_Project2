import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, Lock, GraduationCap } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { radius, spacing, typography, shadows } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleLogin = async () => {
    const next: typeof errors = {};
    if (!email) next.email = 'Email is required';
    else if (!email.includes('@')) next.email = 'Enter a valid email';
    if (!password) next.password = 'Password is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (error) {
      setAuthError(error.message);
      return;
    }

    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.brandRow}>
            <View style={styles.logoCircle}>
              <GraduationCap size={28} color={colors.neutral[0]} strokeWidth={2} />
            </View>
            <Text style={styles.brandName}>Presentation LMS</Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.heading}>Welcome back</Text>
            <Text style={styles.subheading}>
              Sign in to manage your academic presentations.
            </Text>

            <View style={styles.fields}>
              <View style={styles.inputWithIcon}>
                <Mail
                  size={20}
                  color={colors.neutral[400]}
                  strokeWidth={2}
                  style={styles.inputIcon}
                />
                <Input
                  placeholder="Email address"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={(t) => {
                    setEmail(t);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  error={errors.email}
                  style={styles.inputWithPadding}
                />
              </View>

              <View style={styles.inputWithIcon}>
                <Lock
                  size={20}
                  color={colors.neutral[400]}
                  strokeWidth={2}
                  style={styles.inputIcon}
                />
                <Input
                  placeholder="Password"
                  secureTextEntry
                  value={password}
                  onChangeText={(t) => {
                    setPassword(t);
                    if (errors.password)
                      setErrors({ ...errors, password: undefined });
                  }}
                  error={errors.password}
                  style={styles.inputWithPadding}
                />
              </View>
            </View>

            {authError ? <Text style={styles.authError}>{authError}</Text> : null}

            <Button
              label={loading ? 'Signing in...' : 'Sign In'}
              onPress={handleLogin}
              disabled={loading}
              style={styles.button}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <Text
                style={styles.footerLink}
                onPress={() => router.push('/(auth)/register')}
              >
                Register
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.primary[500],
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
  },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.lg,
    color: colors.neutral[0],
  },
  formCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadows.lg,
  },
  heading: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.xl,
    color: colors.neutral[900],
  },
  subheading: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: colors.neutral[500],
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  fields: {
    gap: spacing.md,
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: spacing.md + 2,
    zIndex: 1,
  },
  inputWithPadding: {
    paddingLeft: spacing.xl + spacing.md,
    flex: 1,
  },
  button: {
    marginTop: spacing.lg,
  },
  authError: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: colors.error,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  footerText: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: colors.neutral[500],
  },
  footerLink: {
    fontFamily: typography.semibold,
    fontSize: typography.sizes.sm,
    color: colors.primary[500],
  },
});

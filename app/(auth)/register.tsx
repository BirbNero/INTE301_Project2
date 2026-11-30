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
import { User, Mail, Lock } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { radius, spacing, typography, shadows } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase';

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function RegisterScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  const handleRegister = async () => {
    const next: FormErrors = {};
    if (!fullName) next.fullName = 'Full name is required';
    if (!email) next.email = 'Email is required';
    else if (!email.includes('@')) next.email = 'Enter a valid email';
    if (!password) next.password = 'Password is required';
    else if (password.length < 6) next.password = 'Use at least 6 characters';
    if (!confirmPassword) next.confirmPassword = 'Please confirm your password';
    else if (confirmPassword !== password)
      next.confirmPassword = 'Passwords do not match';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setAuthError('');
    setInfoMessage('');

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    setLoading(false);

    if (error) {
      setAuthError(error.message);
      return;
    }

    // If email confirmation is required, there's no session yet.
    // If it's off, the user gets a session immediately.
    if (data.session) {
      router.replace('/(tabs)/home');
    } else {
      setInfoMessage(
        'Account created. Please check your email to confirm your account, then sign in.'
      );
    }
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
          <Text style={styles.brandName}>Presentation LMS</Text>
          <Text style={styles.tagline}>Create your account</Text>

          <View style={styles.formCard}>
            <View style={styles.inputWithIcon}>
              <User
                size={20}
                color={colors.neutral[400]}
                strokeWidth={2}
                style={styles.inputIcon}
              />
              <Input
                placeholder="Full name"
                value={fullName}
                onChangeText={(t) => {
                  setFullName(t);
                  if (errors.fullName)
                    setErrors({ ...errors, fullName: undefined });
                }}
                error={errors.fullName}
                style={styles.inputWithPadding}
              />
            </View>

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

            <View style={styles.inputWithIcon}>
              <Lock
                size={20}
                color={colors.neutral[400]}
                strokeWidth={2}
                style={styles.inputIcon}
              />
              <Input
                placeholder="Confirm password"
                secureTextEntry
                value={confirmPassword}
                onChangeText={(t) => {
                  setConfirmPassword(t);
                  if (errors.confirmPassword)
                    setErrors({ ...errors, confirmPassword: undefined });
                }}
                error={errors.confirmPassword}
                style={styles.inputWithPadding}
              />
            </View>

            {authError ? <Text style={styles.authError}>{authError}</Text> : null}
            {infoMessage ? <Text style={styles.infoMessage}>{infoMessage}</Text> : null}

            <Button
              label={loading ? 'Creating account...' : 'Create Account'}
              onPress={handleRegister}
              disabled={loading}
              style={styles.button}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <Text
                style={styles.footerLink}
                onPress={() => router.push('/(auth)/login')}
              >
                Sign In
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
  brandName: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.xl,
    color: colors.neutral[0],
    marginTop: spacing.xl,
  },
  tagline: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.md,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  formCard: {
    backgroundColor: colors.neutral[0],
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.lg,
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
    marginTop: spacing.sm,
  },
  authError: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: colors.error,
    textAlign: 'center',
  },
  infoMessage: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: colors.success,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.md,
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

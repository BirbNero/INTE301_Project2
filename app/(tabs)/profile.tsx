import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Mail,
  GraduationCap,
  LogOut,
  ChevronRight,
  Pencil,
  Settings,
  HelpCircle,
} from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { radius, spacing, typography, shadows } from '@/constants/theme';
import { sampleUser, samplePresentations } from '@/data/sampleData';
import { Header } from '@/components/Header';
import { Card } from '@/components/ui/Card';

export default function ProfileScreen() {
  const handleLogout = () => {
    router.replace('/(auth)/login');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header title="Profile" />

        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarText}>
              {sampleUser.avatarInitials}
            </Text>
          </View>
          <Text style={styles.name}>{sampleUser.fullName}</Text>
          <Text style={styles.email}>{sampleUser.email}</Text>

          <View style={styles.infoRow}>
            <GraduationCap
              size={16}
              color={colors.neutral[500]}
              strokeWidth={2}
            />
            <Text style={styles.infoText}>{sampleUser.university}</Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.editButton,
              pressed && styles.pressed,
            ]}
          >
            <Pencil size={16} color={colors.primary[500]} strokeWidth={2} />
            <Text style={styles.editText}>Edit Profile</Text>
          </Pressable>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <Card style={styles.statBox}>
            <Text style={styles.statValue}>{samplePresentations.length}</Text>
            <Text style={styles.statLabel}>Presentations</Text>
          </Card>
          <Card style={styles.statBox}>
            <Text style={styles.statValue}>
              {new Set(samplePresentations.map((p) => p.subject)).size}
            </Text>
            <Text style={styles.statLabel}>Subjects</Text>
          </Card>
        </View>

        {/* Menu */}
        <Card style={styles.menu}>
          <MenuItem
            icon={<Settings size={20} color={colors.neutral[600]} strokeWidth={2} />}
            label="Settings"
          />
          <Divider />
          <MenuItem
            icon={
              <HelpCircle size={20} color={colors.neutral[600]} strokeWidth={2} />
            }
            label="Help & Support"
          />
        </Card>

        <Pressable
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.pressed,
          ]}
          onPress={handleLogout}
        >
          <LogOut size={20} color={colors.error} strokeWidth={2} />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({
  icon,
  label,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.menuItem, pressed && styles.pressed]}
      onPress={onPress}
    >
      <View style={styles.menuLeft}>
        {icon}
        <Text style={styles.menuLabel}>{label}</Text>
      </View>
      <ChevronRight size={18} color={colors.neutral[400]} strokeWidth={2} />
    </Pressable>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: colors.neutral[0],
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.xs,
    ...shadows.md,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 999,
    backgroundColor: colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  avatarText: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.xl,
    color: colors.neutral[0],
  },
  name: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.xl,
    color: colors.neutral[900],
  },
  email: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: colors.neutral[500],
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  infoText: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: colors.neutral[600],
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: colors.primary[500],
  },
  editText: {
    fontFamily: typography.semibold,
    fontSize: typography.sizes.sm,
    color: colors.primary[500],
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  statValue: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.xxl,
    color: colors.neutral[900],
  },
  statLabel: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.xs,
    color: colors.neutral[500],
    marginTop: 2,
  },
  menu: {
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  menuLabel: {
    fontFamily: typography.medium,
    fontSize: typography.sizes.md,
    color: colors.neutral[800],
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral[100],
    marginHorizontal: spacing.md,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.neutral[0],
    borderWidth: 1.5,
    borderColor: colors.neutral[200],
    marginTop: spacing.sm,
  },
  logoutText: {
    fontFamily: typography.semibold,
    fontSize: typography.sizes.md,
    color: colors.error,
  },
  pressed: {
    opacity: 0.7,
  },
});

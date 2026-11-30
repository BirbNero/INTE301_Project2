import { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  FileText,
  Upload,
  Clock,
  TrendingUp,
  ChevronRight,
} from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { radius, spacing, typography, shadows } from '@/constants/theme';
import { usePresentations } from '@/hooks/usePresentations';
import { useProfile } from '@/hooks/useProfile';
import { Header } from '@/components/Header';
import { SearchBar } from '@/components/SearchBar';
import { StatCard } from '@/components/StatCard';
import { PresentationItem } from '@/components/PresentationItem';
import { EmptyState } from '@/components/EmptyState';
import { openPresentation } from '@/lib/openPresentation';



export default function DashboardScreen() {
  const [search, setSearch] = useState('');
  const {
    presentations,
    loading: loadingPres,
    refetch,
  } = usePresentations();
  const { profile, loading: loadingProfile } = useProfile();
  useFocusEffect(
    useCallback(() => {
        refetch();
    }, [refetch])
  );

  const recentFiles = useMemo(() => {
    const sorted = [...presentations].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    if (!search.trim()) return sorted.slice(0, 4);
    const q = search.toLowerCase();
    return sorted
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subject.toLowerCase().includes(q) ||
          p.fileName.toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [search, presentations]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topBar}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.userName}>
              {loadingProfile ? '...' : (profile?.fullName ?? 'Student')}
            </Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {profile?.avatarInitials ?? '?'}
            </Text>
          </View>
        </View>

        <SearchBar value={search} onChangeText={setSearch} />

        <View style={styles.statsRow}>
          <StatCard
            icon={<FileText size={20} color={colors.primary[500]} strokeWidth={2} />}
            label="Presentations"
            value={loadingPres ? '...' : presentations.length}
          />
          <View style={styles.statGap} />
          <StatCard
            icon={
              <TrendingUp size={20} color={colors.secondary[600]} strokeWidth={2} />
            }
            label="Subjects"
            value={loadingPres ? '...' : new Set(presentations.map((p) => p.subject)).size}
          />
        </View>

        {/* Quick upload */}
        <Pressable
          style={({ pressed }) => [styles.uploadCard, pressed && styles.pressed]}
          onPress={() => router.push('/(tabs)/home/upload')}
        >
          <View style={styles.uploadIconWrap}>
            <Upload size={22} color={colors.neutral[0]} strokeWidth={2} />
          </View>
          <View style={styles.uploadContent}>
            <Text style={styles.uploadTitle}>Upload a presentation</Text>
            <Text style={styles.uploadSub}>
              Add a new file to your library
            </Text>
          </View>
          <ChevronRight size={20} color={colors.neutral[400]} strokeWidth={2} />
        </Pressable>

        {/* Recent files */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Clock size={18} color={colors.neutral[700]} strokeWidth={2} />
            <Text style={styles.sectionTitle}>Recent uploads</Text>
          </View>
          <Pressable onPress={() => router.push('/(tabs)/files')}>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>

        {recentFiles.length === 0 ? (
          <EmptyState
            icon={<FileText size={28} color={colors.neutral[400]} strokeWidth={2} />}
            title="No presentations found"
            message="Try a different search term."
          />
        ) : (
          <View style={styles.list}>
            {recentFiles.map((item) => (
                <PresentationItem
                    key={item.id}
                    item={item}
                    onPress={(selectedItem) => openPresentation(selectedItem.filePath)}
                />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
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
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  greeting: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: colors.neutral[500],
  },
  userName: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.xl,
    color: colors.neutral[900],
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.sm,
    color: colors.neutral[0],
  },
  statsRow: {
    flexDirection: 'row',
  },
  statGap: {
    width: spacing.md,
  },
  uploadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary[500],
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.md,
    ...shadows.md,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  uploadIconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadContent: {
    flex: 1,
  },
  uploadTitle: {
    fontFamily: typography.semibold,
    fontSize: typography.sizes.md,
    color: colors.neutral[0],
  },
  uploadSub: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.xs,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  sectionTitle: {
    fontFamily: typography.semibold,
    fontSize: typography.sizes.md,
    color: colors.neutral[800],
  },
  seeAll: {
    fontFamily: typography.medium,
    fontSize: typography.sizes.sm,
    color: colors.primary[500],
  },
  list: {
    gap: spacing.sm,
  },
});

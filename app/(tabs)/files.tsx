import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FolderOpen, FileText } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { radius, spacing, typography, shadows } from '@/constants/theme';
import { usePresentations } from '@/hooks/usePresentations';
import { SearchBar } from '@/components/SearchBar';
import { PresentationItem } from '@/components/PresentationItem';
import { EmptyState } from '@/components/EmptyState';
import { Header } from '@/components/Header';
import { subjects } from '@/data/sampleData';
import { Subject } from '@/types';
import { openPresentation } from '@/lib/openPresentation';
import { useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { Alert } from 'react-native';
import { supabase } from '@/lib/supabase';
import { Presentation } from '@/types';


const ALL_SUBJECTS: (Subject | 'All')[] = ['All', ...subjects];

export default function FilesScreen() {
  const [search, setSearch] = useState('');
  const [activeSubject, setActiveSubject] = useState<Subject | 'All'>('All');
  const { presentations, loading, refetch } = usePresentations();

  useFocusEffect(
    useCallback(() => {
        refetch();
    }, [refetch])
  );
  const handleDelete = (item: Presentation) => {
    Alert.alert(
        'Delete Presentation',
        `Are you sure you want to delete "${item.title}"?`,
        [
            {
                text: 'Cancel',
                style: 'cancel',
            },
        {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
            try {
                // First, remove the actual file from Storage
                const { error: storageError } = await supabase.storage
                    .from('presentations')
                    .remove([item.filePath]);

                if (storageError) throw storageError;

                // Then, remove its database record
                const { error: dbError } = await supabase
                    .from('presentations')
                    .delete()
                    .eq('id', item.id);

                if (dbError) throw dbError;

                // Refresh the presentation list
                refetch();

            } catch (error) {
                console.error('DELETE PRESENTATION ERROR:', error);

                Alert.alert(
                    'Delete Failed',
                    'Unable to delete this presentation. Please try again.'
                );
             }
            },
          },
        ]
      );
    };

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return presentations
      .filter((p) => {
        const matchSubject =
          activeSubject === 'All' || p.subject === activeSubject;
        const matchSearch =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.fileName.toLowerCase().includes(q) ||
          p.subject.toLowerCase().includes(q);
        return matchSubject && matchSearch;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [search, activeSubject, presentations]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Header title="My Presentations" subtitle={`${filtered.length} files`} />

        <SearchBar value={search} onChangeText={setSearch} />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {ALL_SUBJECTS.map((s) => {
            const active = s === activeSubject;
            return (
              <Pressable
                key={s}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setActiveSubject(s)}
              >
                <Text
                  style={[
                    styles.chipText,
                    active && styles.chipTextActive,
                  ]}
                  numberOfLines={1}
                >
                  {s}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {loading ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color={colors.primary[500]} />
          </View>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={
              <FolderOpen
                size={28}
                color={colors.neutral[400]}
                strokeWidth={2}
              />
            }
            title="No presentations found"
            message="Try adjusting your search or filter."
          />
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <PresentationItem
                item={item}
                onPress={(selectedItem) =>
                    openPresentation(selectedItem.filePath)
                }
                onDelete={handleDelete}
              />
            )}
            ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  container: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  chips: {
    gap: spacing.sm,
    paddingVertical: 2,
    alignItems: 'center',
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.neutral[100],
    borderWidth: 1,
    borderColor: colors.neutral[200],
    alignSelf: 'flex-start',
    flexGrow: 0,
    flexShrink: 0,
  },
  chipActive: {
    backgroundColor: colors.primary[500],
    borderColor: colors.primary[500],
  },
  chipText: {
    fontFamily: typography.medium,
    fontSize: typography.sizes.xs,
    color: colors.neutral[600],
  },
  chipTextActive: {
    color: colors.neutral[0],
  },
  list: {
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
});

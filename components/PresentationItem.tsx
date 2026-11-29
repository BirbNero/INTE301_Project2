import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { radius, spacing, typography, shadows } from '@/constants/theme';
import { Presentation, PresentationFileType } from '@/types';

const fileTypeColors: Record<PresentationFileType, string> = {
  pdf: colors.error,
  ppt: colors.secondary[600],
  pptx: colors.secondary[500],
  key: colors.neutral[700],
  doc: colors.info,
  docx: colors.info,
};

const fileTypeLabels: Record<PresentationFileType, string> = {
  pdf: 'PDF',
  ppt: 'PPT',
  pptx: 'PPTX',
  key: 'KEY',
  doc: 'DOC',
  docx: 'DOCX',
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatSize(kb: number): string {
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${kb} KB`;
}

interface PresentationItemProps {
  item: Presentation;
  onPress?: (item: Presentation) => void;
}

export function PresentationItem({ item, onPress }: PresentationItemProps) {
  const badgeColor = fileTypeColors[item.fileType];

  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={() => onPress?.(item)}
    >
      <View style={[styles.badge, { backgroundColor: badgeColor }]}>
        <Text style={styles.badgeText}>{fileTypeLabels[item.fileType]}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.fileName} numberOfLines={1}>
          {item.fileName}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.subject}>{item.subject}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.meta}>{formatDate(item.uploadDate)}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.meta}>{formatSize(item.sizeKB)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[0],
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.md,
    ...shadows.sm,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  badge: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.xs,
    color: colors.neutral[0],
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: typography.semibold,
    fontSize: typography.sizes.md,
    color: colors.neutral[900],
  },
  fileName: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.xs,
    color: colors.neutral[500],
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: 2,
  },
  subject: {
    fontFamily: typography.medium,
    fontSize: typography.sizes.xs,
    color: colors.primary[500],
  },
  dot: {
    color: colors.neutral[300],
    fontSize: typography.sizes.xs,
  },
  meta: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.xs,
    color: colors.neutral[500],
  },
});

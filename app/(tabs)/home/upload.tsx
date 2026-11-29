import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  FileUp,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { radius, spacing, typography, shadows } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { subjects } from '@/data/sampleData';
import { Subject } from '@/types';

export default function UploadScreen() {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState<Subject | ''>('');
  const [customSubject, setCustomSubject] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [fileSelected, setFileSelected] = useState(false);
  const [errors, setErrors] = useState<{
    title?: string;
    subject?: string;
    file?: string;
  }>({});
  const [success, setSuccess] = useState(false);

  const handlePickFile = () => {
    // Frontend only — simulate selecting a file
    setFileSelected(true);
    if (errors.file) setErrors({ ...errors, file: undefined });
    if (!title) setTitle('New Presentation');
  };

  const handleUpload = () => {
    const next: typeof errors = {};
    if (!fileSelected) next.file = 'Please select a file';
    if (!title.trim()) next.title = 'Title is required';
    const effectiveSubject = subject === 'Other' ? customSubject : subject;
    if (!effectiveSubject) next.subject = 'Subject is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Frontend only — show success then go back
    setSuccess(true);
    setTimeout(() => router.back(), 1200);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.topBar}>
          <Pressable
            style={styles.backBtn}
            onPress={() => router.back()}
            hitSlop={8}
          >
            <ArrowLeft size={22} color={colors.neutral[800]} strokeWidth={2} />
          </Pressable>
          <Text style={styles.topTitle}>Upload Presentation</Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* File picker */}
          <Pressable
            style={({ pressed }) => [
              styles.filePicker,
              fileSelected && styles.filePickerSelected,
              pressed && styles.pressed,
              errors.file && styles.filePickerError,
            ]}
            onPress={handlePickFile}
          >
            <View style={styles.fileIconWrap}>
              <FileUp
                size={26}
                color={
                  fileSelected ? colors.primary[500] : colors.neutral[400]
                }
                strokeWidth={2}
              />
            </View>
            <Text style={styles.filePickerTitle}>
              {fileSelected ? 'File selected' : 'Tap to select a file'}
            </Text>
            <Text style={styles.filePickerSub}>
              {fileSelected
                ? 'presentation-file.pdf'
                : 'PDF, PPT, PPTX, DOC, DOCX up to 50 MB'}
            </Text>
          </Pressable>
          {errors.file ? (
            <Text style={styles.fieldError}>{errors.file}</Text>
          ) : null}

          {/* Title */}
          <View style={styles.field}>
            <Input
              label="Presentation title"
              placeholder="e.g. Intro to Neural Networks"
              value={title}
              onChangeText={(t) => {
                setTitle(t);
                if (errors.title)
                  setErrors({ ...errors, title: undefined });
              }}
              error={errors.title}
            />
          </View>

          {/* Subject picker */}
          <View style={styles.field}>
            <Text style={styles.label}>Subject</Text>
            <Pressable
              style={[
                styles.dropdown,
                errors.subject && styles.dropdownError,
              ]}
              onPress={() => setPickerOpen((v) => !v)}
            >
              <Text
                style={[
                  styles.dropdownText,
                  !subject && styles.dropdownPlaceholder,
                ]}
              >
                {subject || 'Select a subject'}
              </Text>
              <ChevronDown
                size={20}
                color={colors.neutral[400]}
                strokeWidth={2}
                style={[
                  styles.chevron,
                  pickerOpen && styles.chevronUp,
                ]}
              />
            </Pressable>
            {errors.subject ? (
              <Text style={styles.fieldError}>{errors.subject}</Text>
            ) : null}

            {pickerOpen ? (
              <View style={styles.options}>
                {subjects.map((s) => (
                  <Pressable
                    key={s}
                    style={[
                      styles.option,
                      s === subject && styles.optionActive,
                    ]}
                    onPress={() => {
                      setSubject(s);
                      setPickerOpen(false);
                      if (errors.subject)
                        setErrors({ ...errors, subject: undefined });
                    }}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        s === subject && styles.optionTextActive,
                      ]}
                    >
                      {s}
                    </Text>
                  </Pressable>
                ))}
              </View>
            ) : null}

            {/* Custom subject input when "Other" */}
            {subject === 'Other' ? (
              <View style={styles.customWrap}>
                <Input
                  placeholder="Enter subject name"
                  value={customSubject}
                  onChangeText={setCustomSubject}
                />
              </View>
            ) : null}
          </View>

          <Button
            label={success ? 'Uploaded!' : 'Upload Presentation'}
            onPress={handleUpload}
            disabled={success}
            style={styles.uploadBtn}
          />

          {success ? (
            <View style={styles.successBanner}>
              <CheckCircle2
                size={18}
                color={colors.success}
                strokeWidth={2}
              />
              <Text style={styles.successText}>
                Presentation uploaded successfully
              </Text>
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  flex: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backBtn: {
    padding: spacing.xs,
  },
  topTitle: {
    fontFamily: typography.bold,
    fontSize: typography.sizes.lg,
    color: colors.neutral[900],
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  filePicker: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xl,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.neutral[300],
    borderRadius: radius.lg,
    backgroundColor: colors.neutral[0],
  },
  filePickerSelected: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[50],
  },
  filePickerError: {
    borderColor: colors.error,
  },
  fileIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 999,
    backgroundColor: colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  filePickerTitle: {
    fontFamily: typography.semibold,
    fontSize: typography.sizes.md,
    color: colors.neutral[800],
  },
  filePickerSub: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.xs,
    color: colors.neutral[500],
  },
  pressed: {
    opacity: 0.85,
  },
  fieldError: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.xs,
    color: colors.error,
    marginTop: -spacing.xs,
  },
  field: {
    gap: spacing.xs,
  },
  label: {
    fontFamily: typography.medium,
    fontSize: typography.sizes.sm,
    color: colors.neutral[700],
  },
  dropdown: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: colors.neutral[200],
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.neutral[0],
  },
  dropdownError: {
    borderColor: colors.error,
  },
  dropdownText: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.md,
    color: colors.neutral[900],
  },
  dropdownPlaceholder: {
    color: colors.neutral[400],
  },
  chevron: {
    transform: [{ rotate: '0deg' }],
  },
  chevronUp: {
    transform: [{ rotate: '180deg' }],
  },
  options: {
    marginTop: spacing.xs,
    backgroundColor: colors.neutral[0],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.neutral[200],
    padding: spacing.xs,
    ...shadows.sm,
  },
  option: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
  },
  optionActive: {
    backgroundColor: colors.primary[50],
  },
  optionText: {
    fontFamily: typography.regular,
    fontSize: typography.sizes.sm,
    color: colors.neutral[700],
  },
  optionTextActive: {
    fontFamily: typography.medium,
    color: colors.primary[500],
  },
  customWrap: {
    marginTop: spacing.sm,
  },
  uploadBtn: {
    marginTop: spacing.sm,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.neutral[0],
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  successText: {
    fontFamily: typography.medium,
    fontSize: typography.sizes.sm,
    color: colors.success,
  },
});

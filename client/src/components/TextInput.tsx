import { StyleSheet, TextInput as NativeTextInput, type TextInputProps, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { fontSize, radius, spacing, useAppTheme } from '@/lib/theme';

type Props = TextInputProps & {
  label: string;
  /** Shown in red under the box, e.g. a message from a zod schema. */
  error?: string;
};

/** A labelled text box in the theme's colors. Takes every option of React Native's own TextInput too. */
export function TextInput({ label, error, multiline, style, ...rest }: Props) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.field}>
      <ThemedText variant="muted">{label}</ThemedText>
      <NativeTextInput
        // Screen readers don't connect the label above to the box, so name the box too.
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        multiline={multiline}
        style={[
          styles.input,
          multiline && styles.multiline,
          {
            color: colors.text,
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : colors.border,
          },
          style,
        ]}
        {...rest}
      />
      {error && (
        <ThemedText variant="muted" style={{ color: colors.danger }} accessibilityRole="alert">
          {error}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  input: {
    // minHeight, not height, so the box grows with larger system text.
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSize.md,
  },
  // Android centers multiline text vertically unless told otherwise.
  multiline: { minHeight: 112, textAlignVertical: 'top' },
});

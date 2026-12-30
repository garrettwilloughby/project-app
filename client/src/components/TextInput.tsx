import { TextInput as NativeTextInput, type TextInputProps, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useAppTheme } from '@/lib/theme';

type Props = Omit<TextInputProps, 'className'> & {
  label: string;
  /** Shown in red under the box, e.g. a message from a zod schema. */
  error?: string;
};

/** A labelled text box in the theme's colors. Takes every option of React Native's own TextInput too. */
export function TextInput({ label, error, multiline, ...rest }: Props) {
  const { colors } = useAppTheme();
  return (
    <View className="gap-1">
      <ThemedText variant="muted">{label}</ThemedText>
      <NativeTextInput
        // Screen readers don't connect the label above to the box, so name the box too.
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        multiline={multiline}
        // Android centers multiline text vertically unless told otherwise.
        textAlignVertical={multiline ? 'top' : undefined}
        // min-h, not h, so the box grows with larger system text.
        className={`rounded-md border bg-surface px-4 py-2 text-md text-text ${
          multiline ? 'min-h-[112px]' : 'min-h-[48px]'
        } ${error ? 'border-danger' : 'border-border'}`}
        {...rest}
      />
      {error && (
        <ThemedText variant="error" accessibilityRole="alert">
          {error}
        </ThemedText>
      )}
    </View>
  );
}

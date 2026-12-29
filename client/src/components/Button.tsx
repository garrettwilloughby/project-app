import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { fontSize, radius, spacing, useAppTheme } from '@/lib/theme';

type Props = {
  title: string;
  onPress: () => void;
  /** primary = filled (the main action), secondary = outlined (everything else). */
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  /** Shows a spinner and blocks presses, e.g. while a request is in flight. */
  loading?: boolean;
};

export function Button({ title, onPress, variant = 'primary', disabled, loading }: Props) {
  const { colors } = useAppTheme();
  const isPrimary = variant === 'primary';
  const textColor = isPrimary ? colors.onPrimary : colors.primary;
  const inactive = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      // Tells screen readers this is a button and whether it can be pressed.
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
      // Pressable passes { pressed } so we can dim the button while a finger is on it.
      style={({ pressed }) => [
        styles.base,
        isPrimary
          ? { backgroundColor: colors.primary }
          : { borderWidth: 1, borderColor: colors.primary },
        (pressed || inactive) && styles.dimmed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 44, // Apple's minimum comfortable tap size
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { fontSize: fontSize.md, fontWeight: '600' },
  dimmed: { opacity: 0.6 },
});

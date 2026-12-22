import { StyleSheet, Text, type TextProps } from 'react-native';
import { fontSize, useAppTheme } from '@/lib/theme';

type Props = TextProps & { variant?: 'body' | 'title' | 'muted' };

/**
 * A plain <Text> is always black, so it disappears in dark mode.
 * This picks the right color from the theme; use it instead of <Text> in screens.
 */
export function ThemedText({ variant = 'body', style, ...rest }: Props) {
  const { colors } = useAppTheme();
  const color = variant === 'muted' ? colors.textMuted : colors.text;
  return <Text style={[styles[variant], { color }, style]} {...rest} />;
}

const styles = StyleSheet.create({
  body: { fontSize: fontSize.md },
  title: { fontSize: fontSize.xl, fontWeight: '600' },
  muted: { fontSize: fontSize.sm },
});

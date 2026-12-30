import { Text, type TextProps } from 'react-native';

const variants = {
  body: 'text-md text-text',
  small: 'text-sm text-text',
  muted: 'text-sm text-text-muted',
  title: 'text-xl font-semibold text-text',
  error: 'text-sm text-danger',
};

type Props = TextProps & { variant?: keyof typeof variants };

/**
 * A plain <Text> is always black, so it disappears in dark mode.
 * This picks the right color from the theme; use it instead of <Text> in screens.
 *
 * `className` adds to the variant. Don't use it to change size or color: when two classes clash, the
 * later one in the stylesheet wins, not the later one you wrote. Add a variant instead.
 */
export function ThemedText({ variant = 'body', className = '', ...rest }: Props) {
  return <Text className={`${variants[variant]} ${className}`} {...rest} />;
}

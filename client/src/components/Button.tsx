import { ActivityIndicator, Pressable, Text } from 'react-native';
import { useAppTheme } from '@/lib/theme';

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
  const inactive = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      // Tells screen readers this is a button and whether it can be pressed.
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
      // min-h-[44px] is Apple's minimum comfortable tap size. `active:` applies while it's pressed.
      className={`min-h-[44px] items-center justify-center rounded-md px-6 active:opacity-60 ${
        isPrimary ? 'bg-primary' : 'border border-primary'
      } ${inactive ? 'opacity-60' : ''}`}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.onPrimary : colors.primary} />
      ) : (
        <Text className={`text-md font-semibold ${isPrimary ? 'text-on-primary' : 'text-primary'}`}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

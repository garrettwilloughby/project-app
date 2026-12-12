import { router } from 'expo-router';
import { Settings } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';
import { bottomNav, useAppTheme } from '@/lib/theme';

/** Gear icon for a screen header; opens Settings. */
export function SettingsButton() {
  const { colors } = useAppTheme();
  return (
    <Pressable
      onPress={() => router.push('/settings')}
      accessibilityRole="button"
      accessibilityLabel="Settings"
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Settings size={24} color={colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Larger than the icon so it's easy to tap.
  button: {
    width: bottomNav.hitSize,
    height: bottomNav.hitSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.6 },
});

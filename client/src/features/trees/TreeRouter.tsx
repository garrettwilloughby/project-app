import { Link } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';
import { useAppTheme } from '@/lib/theme';

export function TreeRouter() {
  const { colors } = useAppTheme();
  return (
    <Link href="/trees/add" asChild>
      <Pressable accessibilityLabel="Add a tree" style={styles.button}>
        <Plus size={26} color={colors.accent} />
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  button: { width: 48, height: 44, alignItems: 'center', justifyContent: 'center' },
});

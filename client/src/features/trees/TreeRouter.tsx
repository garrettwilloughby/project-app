import { Link } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { Pressable } from 'react-native';
import { useAppTheme } from '@/lib/theme';

export function TreeRouter() {
  const { colors } = useAppTheme();
  return (
    <Link href="/trees/add" asChild>
      <Pressable accessibilityLabel="Add a tree" className="h-11 w-12 items-center justify-center">
        <Plus size={26} color={colors.accent} />
      </Pressable>
    </Link>
  );
}

import { LayoutGrid, List } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { useAppTheme } from '@/lib/theme';

export type TreesView = 'grid' | 'list';

const options = [
  { value: 'list', label: 'List view', Icon: List },
  { value: 'grid', label: 'Card view', Icon: LayoutGrid },
] as const;

type Props = { value: TreesView; onChange: (view: TreesView) => void };

/** Two side-by-side icon buttons; the selected one is filled green. */
export function ViewToggle({ value, onChange }: Props) {
  const { colors } = useAppTheme();
  return (
    <View className="flex-row rounded-md bg-surface">
      {options.map(({ value: option, label, Icon }) => {
        const selected = option === value;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ selected }}
            className={`h-11 w-12 items-center justify-center rounded-md ${selected ? 'bg-accent' : ''}`}
          >
            <Icon size={20} color={selected ? colors.onAccent : colors.textMuted} />
          </Pressable>
        );
      })}
    </View>
  );
}

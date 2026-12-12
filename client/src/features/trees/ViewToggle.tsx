import { LayoutGrid, List } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { radius, useAppTheme } from '@/lib/theme';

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
    <View style={[styles.group, { backgroundColor: colors.surface }]}>
      {options.map(({ value: option, label, Icon }) => {
        const selected = option === value;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ selected }}
            style={[styles.option, selected && { backgroundColor: colors.accent }]}
          >
            <Icon size={20} color={selected ? colors.onAccent : colors.textMuted} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { flexDirection: 'row', borderRadius: radius.md },
  option: {
    width: 48,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

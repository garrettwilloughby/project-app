import { Check, ChevronDown } from 'lucide-react-native';
import { useState } from 'react';
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TextInput } from '@/components/TextInput';
import { ThemedText } from '@/components/ThemedText';
import { radius, spacing, useAppTheme } from '@/lib/theme';

type Value = string | number;

type Props<T extends Value> = {
  label: string;
  value: T | null;
  options: { value: T; label: string }[];
  onChange: (value: T | null) => void;
  /** Text for the "nothing chosen" row at the top of the list. */
  emptyLabel?: string;
  /** Adds a box that filters the list as you type, with a letter or number keyboard. */
  search?: 'text' | 'number';
};

/** True if any word in the label starts with the query: "195" finds 1950, "palm" finds Acer palmatum. */
function matches(label: string, query: string) {
  return ` ${label.toLowerCase()}`.includes(` ${query}`);
}

/** A dropdown: looks like a TextInput, and opens a list at the bottom of the screen. */
export function Select<T extends Value>({
  label,
  value,
  options,
  onChange,
  emptyLabel = 'Not set',
  search,
}: Props<T>) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const trimmed = query.trim().toLowerCase();

  const rows: { value: T | null; label: string }[] = trimmed
    ? options.filter((option) => matches(option.label, trimmed))
    : [{ value: null, label: emptyLabel }, ...options];
  // Falls back to the raw value, so a saved value that isn't in the list still shows.
  const selectedLabel =
    value === null ? '' : (options.find((o) => o.value === value)?.label ?? String(value));

  return (
    <View style={styles.field}>
      <ThemedText variant="muted">{label}</ThemedText>
      <Pressable
        onPress={() => {
          Keyboard.dismiss(); // otherwise it can cover the list
          setQuery('');
          setOpen(true);
        }}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selectedLabel || emptyLabel}`}
        style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}
      >
        <ThemedText style={styles.boxText}>{selectedLabel}</ThemedText>
        <ChevronDown size={20} color={colors.textMuted} />
      </Pressable>

      {/* onRequestClose is Android's back button. */}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        {/* Lifts the list above the keyboard while searching. */}
        <KeyboardAvoidingView behavior="padding" style={styles.overlay}>
          {/* The dimmed area above the list; tapping it closes the list. */}
          <Pressable
            style={styles.backdrop}
            onPress={() => setOpen(false)}
            accessibilityRole="button"
            accessibilityLabel="Close"
          />
          <View
            style={[
              styles.sheet,
              search && styles.searchSheet,
              { backgroundColor: colors.background, paddingBottom: insets.bottom },
            ]}
          >
            <ThemedText style={styles.title}>{label}</ThemedText>
            {search && (
              <View style={styles.search}>
                <TextInput
                  label="Type to filter"
                  value={query}
                  onChangeText={setQuery}
                  keyboardType={search === 'number' ? 'number-pad' : 'default'}
                  autoCorrect={false}
                  autoFocus
                />
              </View>
            )}
            <FlatList
              // Lets a row be picked on the first tap while the keyboard is open.
              keyboardShouldPersistTaps="handled"
              ListEmptyComponent={
                <ThemedText variant="muted" style={styles.noMatches}>
                  No matches
                </ThemedText>
              }
              data={rows}
              keyExtractor={(row) => String(row.value)}
              renderItem={({ item }) => {
                const selected = item.value === value;
                return (
                  <Pressable
                    onPress={() => {
                      onChange(item.value);
                      setOpen(false);
                    }}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    style={[styles.row, { borderTopColor: colors.border }]}
                  >
                    <ThemedText variant={item.value === null ? 'muted' : 'body'}>
                      {item.label}
                    </ThemedText>
                    {selected && <Check size={20} color={colors.accent} />}
                  </Pressable>
                );
              }}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // The field and box match TextInput, so the two line up in a form.
  field: { gap: spacing.xs },
  box: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  boxText: { flex: 1 },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  sheet: {
    maxHeight: '60%',
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    overflow: 'hidden',
  },
  // A fixed height, so the sheet doesn't jump as the list gets shorter.
  searchSheet: { height: '80%', maxHeight: '80%' },
  search: { paddingHorizontal: spacing.md, paddingBottom: spacing.md },
  noMatches: { padding: spacing.md },
  title: { fontWeight: '600', padding: spacing.md },
  row: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});

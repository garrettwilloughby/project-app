import type { Tree } from '@starter/db';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { Select } from '@/components/Select';
import { TextInput } from '@/components/TextInput';
import { spacing } from '@/lib/theme';
import type { TreeFields } from './treesDb';

const firstYear = 1900;

/** This year first, because most trees are young. */
function yearOptions() {
  const thisYear = new Date().getFullYear();
  return Array.from({ length: thisYear - firstYear + 1 }, (_, i) => {
    const year = thisYear - i;
    return { value: year, label: String(year) };
  });
}

export function TreesForm({
  tree,
  onSubmit,
  saving,
}: {
  tree?: Tree;
  onSubmit: (fields: TreeFields) => void;
  saving?: boolean;
}) {
  const [name, setName] = useState(tree?.name ?? '');
  const [species, setSpecies] = useState(tree?.species ?? '');
  const [birthYear, setBirthYear] = useState(tree?.birthYear ?? null);
  const [notes, setNotes] = useState(tree?.notes ?? '');

  return (
    <Screen style={styles.screen} scroll keyboardAvoiding>
      <View style={styles.form}>
        <TextInput label="Name" value={name} onChangeText={setName} autoFocus />
        <TextInput label="Species" value={species} onChangeText={setSpecies} />
        <Select
          label="Birth year"
          value={birthYear}
          options={yearOptions()}
          onChange={setBirthYear}
          emptyLabel="Not sure"
          search="number"
        />
        <TextInput label="Notes" value={notes} onChangeText={setNotes} multiline />
      </View>
      <Button
        title={tree ? 'Save' : 'Add'}
        loading={saving}
        disabled={!name.trim()}
        onPress={() => {
          const fields: TreeFields = {
            name: name.trim(),
            // The table uses null, not '', for "not filled in".
            species: species.trim() || null,
            birthYear,
            notes: notes.trim() || null,
          };
          onSubmit(fields);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { padding: spacing.md, gap: spacing.md },
  form: { gap: spacing.md },
});

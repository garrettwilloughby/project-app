import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert } from 'react-native';
import { TreesForm } from './TreesForm';
import { createTree, type TreeFields } from './treesDb';

export function AddTreeScreen() {
  const [saving, setSaving] = useState(false); // shows the button's spinner
  // State only changes on the next render, so a fast double tap could save twice. A ref changes now.
  const isSaving = useRef(false);

  async function save(fields: TreeFields) {
    if (isSaving.current) return;
    isSaving.current = true;
    setSaving(true);
    try {
      await createTree(fields);
      // The list updates by itself, because useTrees watches the table.
      router.dismissTo('/');
    } catch (error) {
      console.error(error);
      Alert.alert('Could not save your tree', 'Please try again.');
      isSaving.current = false;
      setSaving(false);
    }
  }

  return <TreesForm onSubmit={save} saving={saving} />;
}

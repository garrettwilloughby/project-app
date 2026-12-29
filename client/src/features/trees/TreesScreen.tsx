import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { ThemedText } from '@/components/ThemedText';
import { spacing } from '@/lib/theme';
import { useBottomNavHeight } from '@/nav/BottomNav';
import { TreeGridCard, TreeListCard } from './TreeCard';
import { seedTrees } from './seedTrees';
import { useTrees } from './treesDb';
import { type TreesView, ViewToggle } from './ViewToggle';

// The default tab: app/(tabs)/index.tsx points here, and Expo Router opens index at "/".
export function TreesScreen() {
  const [view, setView] = useState<TreesView>('list');
  const navHeight = useBottomNavHeight();
  const isGrid = view === 'grid';
  const { trees, error, loading } = useTrees();

  useEffect(() => {
    // __DEV__ is false in TestFlight builds, so testers start with an empty list.
    if (__DEV__) seedTrees().catch(console.error);
  }, []);

  if (loading) return null;
  if (error) {
    return (
      <Screen centered bottomNav>
        <ThemedText>Could not load your trees.</ThemedText>
        <ThemedText variant="muted">{error.message}</ThemedText>
      </Screen>
    );
  }

  return (
    // No `bottomNav` on Screen: the list leaves room for the floating bar itself (see marginBottom).
    <Screen style={styles.screen}>
      <View style={styles.toolbar}>
        <ThemedText variant="muted">
          {trees.length} {trees.length === 1 ? 'tree' : 'trees'}
        </ThemedText>
        <ViewToggle value={view} onChange={setView} />
      </View>
      <FlatList
        // FlatList can't change numColumns while mounted; a new key makes React build a fresh list.
        key={view}
        data={trees}
        keyExtractor={(tree) => tree.id}
        numColumns={isGrid ? 2 : 1}
        renderItem={({ item }) => (
          <View style={isGrid ? styles.gridCell : styles.listCell}>
            {isGrid ? <TreeGridCard tree={item} /> : <TreeListCard tree={item} />}
          </View>
        )}
        // A margin on the list itself (not padding inside it) ends the scroll area above the bar,
        // so cards never pass behind it.
        style={{ marginBottom: navHeight }}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<ThemedText style={styles.empty}>No trees yet.</ThemedText>}
      />
    </Screen>
  );
}

// Keeps cards a sensible size in a wide browser window; phones are narrower than this.
const maxWidth = 640;

const styles = StyleSheet.create({
  screen: { padding: 0, gap: 0 },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    width: '100%',
    maxWidth,
    alignSelf: 'center',
  },
  list: { paddingHorizontal: spacing.sm, width: '100%', maxWidth, alignSelf: 'center' },
  empty: { textAlign: 'center', padding: spacing.lg },
  // A fixed 50% (not flex: 1) keeps the last card half-width when there's an odd number of trees.
  gridCell: { width: '50%', padding: spacing.sm },
  listCell: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
});

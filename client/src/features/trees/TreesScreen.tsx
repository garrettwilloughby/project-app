import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { ThemedText } from '@/components/ThemedText';
import { useBottomNavHeight } from '@/nav/BottomNav';
import { TreeGridCard, TreeListCard } from './TreeCard';
import { useTrees } from './treesDb';
import { type TreesView, ViewToggle } from './ViewToggle';

// The default tab: app/(tabs)/index.tsx points here, and Expo Router opens index at "/".
export function TreesScreen() {
  const [view, setView] = useState<TreesView>('list');
  const navHeight = useBottomNavHeight();
  const isGrid = view === 'grid';
  const { trees, error, loading } = useTrees();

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
    <Screen className="">
      <View className="w-full max-w-[640px] flex-row items-center justify-between self-center px-4 py-2">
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
          // w-1/2 (not flex-1) keeps the last card half-width when there's an odd number of trees.
          <View className={isGrid ? 'w-1/2 p-2' : 'px-2 py-1'}>
            {isGrid ? <TreeGridCard tree={item} /> : <TreeListCard tree={item} />}
          </View>
        )}
        // A margin on the list itself (not padding inside it) ends the scroll area above the bar,
        // so cards never pass behind it.
        style={{ marginBottom: navHeight }}
        // max-w keeps cards a sensible size in a wide browser window; phones are narrower than this.
        contentContainerClassName="w-full max-w-[640px] self-center px-2"
        ListEmptyComponent={
          <ThemedText className="p-6 text-center">No trees yet. Tap + to add one.</ThemedText>
        }
      />
    </Screen>
  );
}

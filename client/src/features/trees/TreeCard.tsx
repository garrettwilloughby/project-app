import { View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import type { Tree } from '@starter/db';
import { TreePicture } from './TreePicture';

/** Card view: square picture, then the name, then the species in italics. */
export function TreeGridCard({ tree }: { tree: Tree }) {
  return (
    <View // grow fills the cell, so two cards in a row match in height even if one name wraps.
      className="grow overflow-hidden rounded-lg bg-surface"
    >
      <TreePicture treeId={tree.id} />
      <View className="gap-0.5 p-2">
        <ThemedText className="font-semibold" numberOfLines={2}>
          {tree.name}
        </ThemedText>
        {tree.species && (
          <ThemedText variant="muted" className="italic" numberOfLines={2}>
            {tree.species}
          </ThemedText>
        )}
      </View>
    </View>
  );
}

/** List view: picture on the left, description and details on the right. */
export function TreeListCard({ tree }: { tree: Tree }) {
  return (
    <View className="flex-row items-center gap-4 overflow-hidden rounded-lg bg-surface p-2">
      {/* About a third of the card, so it scales with the phone, within limits. */}
      <View className="w-[32%] min-w-[96px] max-w-[128px] overflow-hidden rounded-md">
        <TreePicture treeId={tree.id} />
      </View>
      {/* flex-1 takes the remaining width, so long text wraps instead of overflowing. */}
      <View className="flex-1 gap-1 pr-2">
        <ThemedText className="font-semibold" numberOfLines={2}>
          {tree.name}
        </ThemedText>
        {tree.species && (
          <ThemedText variant="muted" className="italic" numberOfLines={2}>
            {tree.species}
          </ThemedText>
        )}
        {tree.notes && (
          <ThemedText variant="small" numberOfLines={2}>
            {tree.notes}
          </ThemedText>
        )}
        {tree.birthYear !== null && (
          <ThemedText variant="muted">Growing since {tree.birthYear}</ThemedText>
        )}
      </View>
    </View>
  );
}

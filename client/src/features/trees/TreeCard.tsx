import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { fontSize, radius, spacing, useAppTheme } from '@/lib/theme';
import type { Tree } from './fakeTrees';
import { TreePicture } from './TreePicture';

/** Card view: square picture, then the name, then the species in italics. */
export function TreeGridCard({ tree }: { tree: Tree }) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.card, styles.gridCard, { backgroundColor: colors.surface }]}>
      <TreePicture picture={tree.picture} />
      <View style={styles.gridText}>
        <ThemedText style={styles.name} numberOfLines={2}>
          {tree.name}
        </ThemedText>
        <ThemedText variant="muted" style={styles.species} numberOfLines={2}>
          {tree.species}
        </ThemedText>
      </View>
    </View>
  );
}

/** List view: picture on the left, description and details on the right. */
export function TreeListCard({ tree }: { tree: Tree }) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.card, styles.listCard, { backgroundColor: colors.surface }]}>
      <View style={styles.listPicture}>
        <TreePicture picture={tree.picture} />
      </View>
      <View style={styles.listText}>
        <ThemedText style={styles.name} numberOfLines={2}>
          {tree.name}
        </ThemedText>
        <ThemedText variant="muted" style={styles.species} numberOfLines={2}>
          {tree.species}
        </ThemedText>
        <ThemedText style={styles.description} numberOfLines={2}>
          {tree.description}
        </ThemedText>
        {/* Two separate texts in a wrapping row: side by side if they fit, stacked if not. */}
        <View style={styles.details}>
          <ThemedText variant="muted">{tree.ageYears} years old</ThemedText>
          <ThemedText variant="muted">Watered: {tree.lastWatered}</ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // overflow: 'hidden' clips the picture to the card's rounded corners.
  card: { borderRadius: radius.lg, overflow: 'hidden' },
  // Fills the cell, so two cards in a row match in height even if one name wraps.
  gridCard: { flexGrow: 1 },
  gridText: { padding: spacing.sm, gap: 2 },
  listCard: { flexDirection: 'row', alignItems: 'center', padding: spacing.sm, gap: spacing.md },
  // About a third of the card, so the picture scales with the phone: ~96px on the smallest, ~109px on
  // a 390px iPhone. The limits stop it getting tiny, or huge in a browser.
  listPicture: {
    width: '32%',
    minWidth: 96,
    maxWidth: 128,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  // flex: 1 makes the text take the remaining width, so long text wraps instead of overflowing.
  listText: { flex: 1, gap: spacing.xs, paddingRight: spacing.sm },
  details: { flexDirection: 'row', flexWrap: 'wrap', columnGap: spacing.md },
  name: { fontWeight: '600' },
  species: { fontStyle: 'italic' },
  description: { fontSize: fontSize.sm },
});

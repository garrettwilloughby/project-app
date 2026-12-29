import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
// react-native's own SafeAreaView is deprecated (iOS-only); this one works on iOS, Android and web.
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { spacing, useAppTheme } from '@/lib/theme';
import { useBottomNavHeight } from '@/nav/BottomNav';

type Props = {
  children: ReactNode;
  /**
   * Which screen edges to keep clear of notches and system bars. Inside the tabs, the
   * header covers the top and the floating nav is handled by `bottomNav`, so the default is
   * sides only. A screen with no header would pass edges={['top', 'left', 'right']}.
   */
  edges?: Edge[];
  /** Center the content vertically and horizontally (handy for empty/loading states). */
  centered?: boolean;
  /** Make the content scrollable. */
  scroll?: boolean;
  /**
   * Set on screens inside the tabs: adds bottom padding equal to the floating nav's height,
   * so nothing ends up hidden behind it.
   */
  bottomNav?: boolean;
  style?: ViewStyle;
};

/** The outer wrapper for every screen: themed background, safe areas, standard padding. */
export function Screen({
  children,
  edges = ['left', 'right'],
  centered,
  scroll,
  bottomNav,
  style,
}: Props) {
  const { colors } = useAppTheme();
  const navHeight = useBottomNavHeight();

  const content: ViewStyle[] = [
    styles.content,
    ...(centered ? [styles.centered] : []),
    ...(bottomNav ? [{ paddingBottom: navHeight + spacing.md }] : []),
    ...(style ? [style] : []),
  ];

  return (
    <SafeAreaView edges={edges} style={[styles.fill, { backgroundColor: colors.background }]}>
      {scroll ? (
        // flexGrow (not flex) lets short content still center, while long content can scroll.
        <ScrollView contentContainerStyle={[styles.grow, ...content]}>{children}</ScrollView>
      ) : (
        <View style={[styles.fill, ...content]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  grow: { flexGrow: 1 },
  content: { padding: spacing.md, gap: spacing.sm },
  centered: { alignItems: 'center', justifyContent: 'center' },
});

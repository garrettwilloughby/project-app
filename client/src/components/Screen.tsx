import { useHeaderHeight } from 'expo-router/react-navigation';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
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
  /** For forms: shrinks the screen when the keyboard opens. Use with `scroll`, inside a navigator. */
  keyboardAvoiding?: boolean;
  style?: ViewStyle;
};

/** The outer wrapper for every screen: themed background, safe areas, standard padding. */
export function Screen({
  children,
  edges = ['left', 'right'],
  centered,
  scroll,
  bottomNav,
  keyboardAvoiding,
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

  const body = scroll ? (
    // flexGrow (not flex) lets short content still center, while long content can scroll.
    // "handled" lets a button work on the first tap; otherwise that tap only closes the keyboard.
    <ScrollView
      contentContainerStyle={[styles.grow, ...content]}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.fill, ...content]}>{children}</View>
  );

  return (
    <SafeAreaView edges={edges} style={[styles.fill, { backgroundColor: colors.background }]}>
      {keyboardAvoiding ? <KeyboardSpace>{body}</KeyboardSpace> : body}
    </SafeAreaView>
  );
}

// Separate from Screen because useHeaderHeight fails outside a navigator, where DatabaseProvider
// shows its error screen.
function KeyboardSpace({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingView
      behavior="padding"
      // The header pushes this view down, so its height has to be counted too.
      keyboardVerticalOffset={useHeaderHeight()}
      style={styles.fill}
    >
      {children}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  grow: { flexGrow: 1 },
  content: { padding: spacing.md, gap: spacing.sm },
  centered: { alignItems: 'center', justifyContent: 'center' },
});

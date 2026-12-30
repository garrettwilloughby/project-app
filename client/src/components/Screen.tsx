import { useHeaderHeight } from 'expo-router/react-navigation';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
// react-native's own SafeAreaView is deprecated (iOS-only); this one works on iOS, Android and web.
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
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
  /** Padding and gap classes for the content. Replaces the default rather than adding to it. */
  className?: string;
};

/** The outer wrapper for every screen: themed background, safe areas, standard padding. */
export function Screen({
  children,
  edges = ['left', 'right'],
  centered,
  scroll,
  bottomNav,
  keyboardAvoiding,
  className = 'gap-2 p-4',
}: Props) {
  const navHeight = useBottomNavHeight();

  const contentClass = `${className} ${centered ? 'items-center justify-center' : ''}`;
  // A calculated size can't be a class, so it stays a style. 16 is the usual screen padding.
  const contentStyle = bottomNav ? { paddingBottom: navHeight + 16 } : undefined;

  const body = scroll ? (
    // grow (not flex-1) lets short content still center, while long content can scroll.
    // "handled" lets a button work on the first tap; otherwise that tap only closes the keyboard.
    <ScrollView
      contentContainerClassName={`grow ${contentClass}`}
      contentContainerStyle={contentStyle}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View className={`flex-1 ${contentClass}`} style={contentStyle}>
      {children}
    </View>
  );

  return (
    <SafeAreaView edges={edges} className="flex-1 bg-background">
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
      className="flex-1"
    >
      {children}
    </KeyboardAvoidingView>
  );
}

import { useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme, type Theme } from 'expo-router';

import { dark, light } from './tokens';

export type Colors = typeof light;

// The center button's numbers decide where the dot and the bar's bottom go, so they're set first.
const circleSize = 64; // the raised center button
const notchGap = 6; // space between the center button and the notch curve
const circleSink = 18; // how far the button's middle sits below the bar's top edge (0 = exactly half above the bar)
const dotSize = 6;
const iconSize = 26;
const iconTop = 18; // side icons' distance from the bar's top edge
// Under a side tab, the active dot sits just below the icon.
const sideDotTop = iconTop + iconSize + 6;
// Under Capture, it sits just below the notch, so it's never in the gap around the button.
const centerDotTop = circleSink + circleSize / 2 + notchGap + 4;

/** Sizes for the floating bottom nav (nav/BottomNav.tsx). */
export const bottomNav = {
  sideInset: 16, // space between the bar and the screen's left/right edges
  maxWidth: 440, // the widest phones; stops the bar stretching across a browser or tablet
  // Tall enough for the notch, the dot under it, and a little space below.
  barHeight: Math.max(centerDotTop, sideDotTop) + dotSize + 8,
  radius: 28,
  circleSize,
  notchGap,
  circleSink,
  notchShoulder: 16, // radius of the rounded corners where the top edge dips into the notch
  iconSize,
  iconTop,
  centerIconSize: 28,
  dotSize,
  sideDotTop,
  centerDotTop,
  minBottomGap: 12, // space under the bar on devices with no home indicator (Android, web)
  hitSize: 48, // minimum tap target
} as const;

/** Colors for the phone's current light/dark setting. Re-renders when the user switches. */
export function useAppTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  return { isDark, colors: isDark ? dark : light };
}

/**
 * Theme for Expo Router's navigators (headers, tab bar). Without this, the header and
 * tab bar would stay light even when the screens are dark.
 */
export function navigationTheme(isDark: boolean): Theme {
  const base = isDark ? DarkTheme : DefaultTheme;
  const c = isDark ? dark : light;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: c.primary,
      background: c.background,
      card: c.background, // header and tab bar background
      text: c.text,
      border: c.border,
    },
  };
}

import { useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme, type Theme } from 'expo-router';

// One place for every color. Screens read colors from useAppTheme() instead of
// hardcoding hex values, so dark mode (and a future rebrand) is a one-file change.
const light = {
  background: '#FFFFFF',
  surface: '#F4F5F7', // cards, inputs: slightly off the background
  text: '#111827',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  primary: '#208AEF', // matches the splash screen color in app.json
  onPrimary: '#FFFFFF', // text drawn on top of primary
  danger: '#DC2626',
  accent: '#2E8B62', // brand green: center nav button + active tab
  onAccent: '#FFFFFF',
  navBar: '#FFFFFF',
  // The design asked for #B5B5B5, but on white that's ~2:1 contrast; icons need >= 3:1 to be
  // readable (WCAG guideline for non-text UI). #8C8C8C is ~3.4:1 and still reads as light gray.
  navInactive: '#8C8C8C',
  navShadow: 'rgba(0, 0, 0, 0.08)',
};

// Same keys as light; TypeScript errors if one is missing.
const dark: typeof light = {
  background: '#0B0F14',
  surface: '#161B22',
  text: '#F3F4F6',
  textMuted: '#9CA3AF',
  border: '#2A313C',
  primary: '#4BA3F5', // a bit lighter so it stays readable on a dark background
  onPrimary: '#FFFFFF',
  danger: '#F87171',
  accent: '#2E8B62',
  onAccent: '#FFFFFF',
  navBar: '#161B22', // a step lighter than the background so the bar stands out without a shadow
  navInactive: '#8B949E',
  navShadow: 'rgba(0, 0, 0, 0.5)',
};

export type Colors = typeof light;

// Shared sizes so spacing looks consistent: use spacing.md, not a random 14.
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const radius = { sm: 6, md: 10, lg: 16 } as const;
export const fontSize = { sm: 13, md: 16, lg: 20, xl: 28 } as const;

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

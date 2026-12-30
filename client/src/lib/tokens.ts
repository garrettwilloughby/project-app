// One place for every color. tailwind.config.ts turns each one into
// classes (textMuted -> `text-text-muted`), and useAppTheme() gives them to icons and navigators.
// Keep this file plain values: Tailwind reads it outside the app, so it can't import React Native.
export const light = {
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
export const dark: typeof light = {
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

// Pixel sizes. `radius` and `fontSize` replace Tailwind's own, e.g. `rounded-lg`, `text-md`.
// Spacing uses Tailwind's scale, where 1 = 4px: xs = 1, sm = 2, md = 4, lg = 6, xl = 8.
export const radius = { sm: 6, md: 10, lg: 16 } as const;
export const fontSize = { sm: 13, md: 16, lg: 20, xl: 28 } as const;

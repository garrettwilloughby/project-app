import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';
import { dark, fontSize, light, radius } from './src/lib/tokens';

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const px = (sizes: Record<string, number>) =>
  Object.fromEntries(Object.entries(sizes).map(([name, size]) => [name, `${size}px`]));

/** { textMuted: '#6B7280' } -> { '--color-text-muted': '#6B7280' } */
const variables = (colors: typeof light) =>
  Object.fromEntries(Object.entries(colors).map(([name, hex]) => [`--color-${kebab(name)}`, hex]));

export default {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  // Works around a NativeWind web bug: its default, 'media', throws an error on startup. Our colors still
  // follow the phone's setting, through the media query in `plugins`.
  darkMode: 'class',
  theme: {
    // These replace Tailwind's defaults, so only the app's own colors and sizes exist.
    colors: {
      transparent: 'transparent',
      backdrop: 'rgba(0, 0, 0, 0.5)',
      ...Object.fromEntries(
        Object.keys(light).map((name) => [kebab(name), `var(--color-${kebab(name)})`]),
      ),
    },
    borderRadius: px(radius),
    fontSize: px(fontSize),
  },
  plugins: [
    // Each color is a variable that changes with the phone's setting, so no `dark:` classes are needed.
    plugin(({ addBase }) =>
      addBase({
        ':root': variables(light),
        '@media (prefers-color-scheme: dark)': { ':root': variables(dark) },
      }),
    ),
  ],
} satisfies Config;

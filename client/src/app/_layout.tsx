import { Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { navigationTheme, useAppTheme } from '@/lib/theme';

export default function RootLayout() {
  const { isDark } = useAppTheme();
  return (
    // ThemeProvider colors every navigator header and the tab bar to match light/dark mode.
    <ThemeProvider value={navigationTheme(isDark)}>
      {/* style="auto" makes the clock/battery icons dark on light screens and light on dark. */}
      <StatusBar style="auto" />
      {/* 'minimal' = back arrow only; otherwise iOS labels it with the previous route's name, "(tabs)". */}
      <Stack screenOptions={{ headerBackButtonDisplayMode: 'minimal' }}>
        {/* The tabs draw their own headers, so hide the Stack's header to avoid two. */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        <Stack.Screen name="health" options={{ title: 'API health' }} />
      </Stack>
    </ThemeProvider>
  );
}

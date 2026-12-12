import { router } from 'expo-router';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { ThemedText } from '@/components/ThemedText';

// Opened from the gear icon in the Trees header. It sits outside (tabs), so the bottom nav is hidden here.
export function SettingsScreen() {
  return (
    <Screen centered>
      <ThemedText variant="title">Settings</ThemedText>
      <ThemedText variant="muted">Coming soon.</ThemedText>
      <Button title="API health" variant="secondary" onPress={() => router.push('/health')} />
    </Screen>
  );
}

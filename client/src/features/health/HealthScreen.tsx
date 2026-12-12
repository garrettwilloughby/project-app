import { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { HealthResponse } from '@starter/shared';
import { API_URL, apiGet } from '@/lib/api';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { ThemedText } from '@/components/ThemedText';
import { spacing } from '@/lib/theme';

type State =
  { kind: 'loading' } | { kind: 'ok'; health: HealthResponse } | { kind: 'error'; message: string };

async function fetchHealth(): Promise<State> {
  try {
    return { kind: 'ok', health: await apiGet('/health', HealthResponse) };
  } catch (e) {
    return { kind: 'error', message: e instanceof Error ? e.message : String(e) };
  }
}

// Checks that the API and database are reachable. Opened from Settings.
export function HealthScreen() {
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    let active = true;
    fetchHealth().then((next) => active && setState(next));
    return () => {
      active = false;
    };
  }, []);

  const recheck = () => {
    setState({ kind: 'loading' });
    fetchHealth().then(setState);
  };

  return (
    <Screen centered>
      {state.kind === 'loading' && <ActivityIndicator />}
      {state.kind === 'ok' && (
        <>
          <ThemedText variant="title">API ✓ DB ✓</ThemedText>
          <ThemedText>DB time: {state.health.db.serverTime}</ThemedText>
          <ThemedText>Users: {state.health.db.userCount}</ThemedText>
        </>
      )}
      {state.kind === 'error' && (
        <>
          <ThemedText variant="title">Cannot reach the API</ThemedText>
          <ThemedText>{state.message}</ThemedText>
        </>
      )}
      <ThemedText variant="muted" style={{ marginTop: spacing.md }}>
        {API_URL}
      </ThemedText>
      <Button title="Check again" onPress={recheck} loading={state.kind === 'loading'} />
    </Screen>
  );
}

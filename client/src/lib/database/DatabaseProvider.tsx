import { type ReactNode, useEffect, useState } from 'react';
import { Screen } from '@/components/Screen';
import { ThemedText } from '@/components/ThemedText';
import { openDatabase } from './client';

/** Opens and migrates the database on app start, and holds back the app until that's done. */
export function DatabaseProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Error>();

  useEffect(() => {
    openDatabase().then(() => setReady(true), setError);
  }, []);

  if (error) {
    return (
      <Screen centered>
        <ThemedText variant="title">Could not open your journal</ThemedText>
        <ThemedText variant="muted">{error.message}</ThemedText>
      </Screen>
    );
  }
  return ready ? children : null;
}

import type { ReactNode } from 'react';
import { Screen } from './Screen';
import { ThemedText } from './ThemedText';

/** Stand-in for tab screens that aren't built yet. */
export function PlaceholderScreen({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Screen centered bottomNav>
      <ThemedText variant="title">{title}</ThemedText>
      <ThemedText variant="muted">Coming soon.</ThemedText>
      {children}
    </Screen>
  );
}

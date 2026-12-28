import { drizzle, type ExpoSQLiteDatabase } from 'drizzle-orm/expo-sqlite';
import { migrate } from 'drizzle-orm/expo-sqlite/migrator';
import { openDatabaseAsync } from 'expo-sqlite';
import migrations from './migrations/migrations';

/** Set by openDatabase(). Safe to use in any screen, because DatabaseProvider waits for it first. */
export let db: ExpoSQLiteDatabase;

/** Opens the database file (creating it on first launch) and runs any migrations it hasn't had yet. */
export async function openDatabase() {
  // Async because in a browser SQLite has to load first; opening it synchronously there fails.
  // The change listener is what lets useLiveQuery re-render a screen after a write.
  const sqlite = await openDatabaseAsync('bonsai.db', { enableChangeListener: true });
  const opened = drizzle(sqlite);
  await migrate(opened, migrations);
  db = opened;
}

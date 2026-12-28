import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Table definitions shared by the phone app and, later, the Cloudflare backend (D1 is also SQLite).
// drizzle-kit runs this file in plain Node to generate migrations, so don't import Expo modules here.

const now = () => new Date().toISOString();

// Columns every table needs. The `$` functions run in JavaScript when Drizzle writes a row, so they
// don't appear in the generated SQL, and raw SQL writes would skip them.
const baseColumns = {
  // A UUID made on the phone (see createTree), so rows created offline never clash when synced.
  id: text('id').primaryKey(),
  createdAt: text('created_at').notNull().$defaultFn(now),
  // Also runs on every update, because sync will later ask "what changed since X?"
  updatedAt: text('updated_at').notNull().$defaultFn(now).$onUpdateFn(now),
  // Soft delete: null means the row is live.
  deletedAt: text('deleted_at'),
};

export const trees = sqliteTable('trees', {
  ...baseColumns,
  name: text('name').notNull(),
  species: text('species'),
  // A year rather than an age, because an age goes out of date.
  birthYear: integer('birth_year'),
  // `enum` is checked by TypeScript only; SQLite would accept any text.
  status: text('status', { enum: ['alive', 'died', 'given_away'] })
    .notNull()
    .default('alive'),
  statusCause: text('status_cause'),
  notes: text('notes'),
});

/** A row read from the table. */
export type Tree = typeof trees.$inferSelect;

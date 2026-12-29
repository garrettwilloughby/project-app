import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// TODO: add a "audit" and "options" table
// TODO: maybe add a carelog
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

export const journalEntries = sqliteTable('journal_entries', {
  ...baseColumns,
  treeId: text('tree_id')
    .notNull()
    .references(() => trees.id),
  entryDate: text('entry_date').notNull(),
  notes: text('notes'),
});

export const reminders = sqliteTable('reminders', {
  ...baseColumns,
  type: text('type', { enum: ['water', 'fertilize', 'prune', 'repot', 'wire', 'other'] }).notNull(),
  treeId: text('tree_id')
    .notNull()
    .references(() => trees.id),
  nextReminderDate: text('next_reminder_date').notNull(),
  repeatInterval: integer('repeat_interval'),
  notificationId: text('notification_id'),
  notes: text('notes'),
});

export const photos = sqliteTable('photos', {
  ...baseColumns,
  treeId: text('tree_id')
    .notNull()
    .references(() => trees.id),
  journalEntryId: text('journal_entry_id').references(() => journalEntries.id),
  date: text('photo_date').notNull(),
  notes: text('notes'),
  // The file name in the app's document directory, e.g. "1234.jpg".
  fileName: text('file_name').notNull(),
});

/** A row read from the table. */
export type Tree = typeof trees.$inferSelect;
export type JournalEntry = typeof journalEntries.$inferSelect;
export type Reminder = typeof reminders.$inferSelect;
export type Photo = typeof photos.$inferSelect;

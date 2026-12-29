# Database (Drizzle + SQLite)

- `schema.ts`: the tables. **This is the only file here you edit by hand.**
- `migrations/phone/`: SQL that Drizzle generates by comparing `schema.ts` with the last migration.
  Everything in it is generated, including `migrations.js` and `meta/`.

The code that opens the database on the phone is in `client/src/lib/database/`.

## Changing a table

Run the commands from `client/`, where the Drizzle config is.

1. Edit `schema.ts`.
2. Generate the migration, with a name that says what changed:

   ```sh
   npx drizzle-kit generate --name create_journal_entries
   ```

3. Read the new `.sql` file in `migrations/phone/` before committing it.
4. Restart the app from the repo root. New migrations run when the app starts:

   ```sh
   npm run dev:app -- --clear
   ```

5. Commit `schema.ts` and everything that changed in `migrations/phone/` together.

## Commands

| Command                               | What it does                                                     |
| ------------------------------------- | ---------------------------------------------------------------- |
| `npx drizzle-kit generate --name <x>` | Writes a migration for the changes in `schema.ts`                |
| `npx drizzle-kit check`               | Checks the migration history for conflicts                       |
| `npx drizzle-kit drop`                | Lets you pick a migration to delete, and updates `migrations.js` |
| `npx drizzle-kit export`              | Prints the SQL for the whole schema without writing any files    |

Don't use `migrate`, `push` or `studio`: they connect to a database from your computer, but this one
lives on the phone.

## Undoing a migration

- **Not on a tester's phone yet:** run `drop`, fix `schema.ts`, then generate again. If your own phone
  already ran it, also delete the app's data (this erases your trees in the app).
- **Already on a tester's phone:** never edit or drop it. Change `schema.ts` and generate a new one.

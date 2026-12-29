import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: '../db/schema.ts', // shared with the Cloudflare backend later
  out: '../db/migrations/phone',
  dialect: 'sqlite',
  driver: 'expo', // also generates migrations.js, which bundles the .sql files into the app
});

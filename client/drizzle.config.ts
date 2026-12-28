import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: '../db/schema.ts', // shared with the Cloudflare backend later; these migrations are phone-only
  out: './src/db/migrations',
  dialect: 'sqlite',
  driver: 'expo', // also generates migrations.js, which bundles the .sql files into the app
});

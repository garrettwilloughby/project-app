import { and, eq, isNull, sql } from 'drizzle-orm';
import { useLiveQuery } from 'drizzle-orm/expo-sqlite';
import { randomUUID } from 'expo-crypto';
import { db } from '@/lib/database/client';
import { type Tree, trees } from '@starter/db';

// The fields a person fills in. The id, timestamps and deleted_at are handled for them.
export type TreeFields = Omit<
  typeof trees.$inferInsert,
  'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
>;

/** All trees that aren't deleted, by name (ignoring case; id breaks ties). Re-renders the screen whenever the table changes. */
export function useTrees() {
  const { data, error, updatedAt } = useLiveQuery(
    db
      .select()
      .from(trees)
      .where(isNull(trees.deletedAt))
      .orderBy(sql`${trees.name} COLLATE NOCASE`, trees.id),
  );
  // `data` starts as [], so updatedAt is how we tell "still loading" from "no trees".
  const loaded = updatedAt !== undefined;
  // useLiveQuery never clears an old error, so once trees have loaded, keep showing them instead.
  return { trees: data, error: loaded ? undefined : error, loading: !loaded && !error };
}

export async function createTree(fields: TreeFields): Promise<Tree> {
  // returning() hands back the saved row, including defaults and timestamps.
  const [tree] = await db
    .insert(trees)
    .values({ ...fields, id: randomUUID() })
    .returning();
  return tree;
}

export async function updateTree(id: string, fields: Partial<TreeFields>) {
  await db
    .update(trees)
    .set(fields)
    .where(and(eq(trees.id, id), isNull(trees.deletedAt)));
}

/** Soft delete: the row stays, so sync can later tell other devices it was deleted. */
export async function deleteTree(id: string) {
  await db.update(trees).set({ deletedAt: new Date().toISOString() }).where(eq(trees.id, id));
}

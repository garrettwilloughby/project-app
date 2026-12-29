import { db } from '@/lib/database/client';
import { trees } from '@starter/db';
import { createTree } from './treesDb';

const sampleTrees = [
  {
    name: 'Old Man',
    species: 'Juniperus procumbens',
    birthYear: 2008,
    notes: 'Informal upright. Wired in spring, needs the lower left branch checked.',
  },
  {
    name: 'Ember',
    species: 'Acer palmatum',
    birthYear: 2017,
    notes: 'Bright red in autumn. Keep out of the afternoon sun.',
  },
  {
    name: 'Waterfall',
    species: 'Pinus thunbergii',
    birthYear: 2002,
    notes: 'Semi-cascade on the tall stand. Candles pinched in June.',
  },
  { name: 'Mystery Seedling' }, // only the required field, to check cards with missing details
];

/** Development only: fills an empty table. Counts deleted rows too, so deleted samples stay gone. */
export async function seedTrees() {
  if ((await db.$count(trees)) > 0) return;
  for (const tree of sampleTrees) await createTree(tree);
}

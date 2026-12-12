// PROTOTYPE DATA: delete this file once trees come from the API.
// The real shape will be a zod schema in shared/, used by both the API and the app.
export type Tree = {
  id: string;
  name: string;
  species: string;
  description: string;
  ageYears: number;
  lastWatered: string;
  /** Which stand-in drawing to show until there are real photos. */
  picture: { shape: 'pads' | 'round' | 'cascade'; foliage: string; background: string };
};

export const fakeTrees: Tree[] = [
  {
    id: '1',
    name: 'Old Man',
    species: 'Juniperus procumbens',
    description: 'Informal upright. Wired in spring, needs the lower left branch checked.',
    ageYears: 18,
    lastWatered: 'Today',
    picture: { shape: 'pads', foliage: '#3F7D5A', background: '#E3EEE6' },
  },
  {
    id: '2',
    name: 'Ember',
    species: 'Acer palmatum',
    description: 'Bright red in autumn. Keep out of the afternoon sun.',
    ageYears: 9,
    lastWatered: 'Yesterday',
    picture: { shape: 'round', foliage: '#C4553B', background: '#F8E8E1' },
  },
  {
    id: '3',
    name: 'Waterfall',
    species: 'Pinus thunbergii',
    description: 'Semi-cascade on the tall stand. Candles pinched in June.',
    ageYears: 24,
    lastWatered: '2 days ago',
    picture: { shape: 'cascade', foliage: '#2F6650', background: '#E1EBEE' },
  },
  {
    id: '4',
    name: 'Biscuit',
    species: 'Ulmus parvifolia',
    description: 'First tree. Grows fast and forgives everything.',
    ageYears: 6,
    lastWatered: 'Today',
    picture: { shape: 'round', foliage: '#7BA05B', background: '#EEF2DF' },
  },
  {
    id: '5',
    name: 'Desk Buddy',
    species: 'Ficus microcarpa',
    description: 'Lives indoors by the east window. Mist the leaves in winter.',
    ageYears: 4,
    lastWatered: '3 days ago',
    picture: { shape: 'pads', foliage: '#4E9166', background: '#F1ECDF' },
  },
];

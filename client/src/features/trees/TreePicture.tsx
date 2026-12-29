import { StyleSheet, View } from 'react-native';
import Svg, { Ellipse, Path } from 'react-native-svg';

// Each foliage clump is [center x, center y, x radius, y radius] on a 100x100 canvas.
const drawings = {
  pads: {
    trunk: 'M50 78 C44 66 60 58 52 46 C48 39 52 32 52 26',
    foliage: [
      [52, 25, 17, 9],
      [34, 41, 16, 8],
      [69, 47, 16, 8],
    ],
  },
  round: {
    trunk: 'M50 78 C48 66 53 60 50 44',
    foliage: [
      [50, 27, 19, 14],
      [34, 39, 16, 12],
      [66, 39, 16, 12],
    ],
  },
  cascade: {
    trunk: 'M56 78 C58 62 50 46 40 46 C30 46 24 54 22 64',
    foliage: [
      [52, 39, 17, 9],
      [32, 46, 14, 8],
      [20, 64, 12, 8],
    ],
  },
};

const looks = [
  { shape: 'pads', foliage: '#3F7D5A', background: '#E3EEE6' },
  { shape: 'round', foliage: '#C4553B', background: '#F8E8E1' },
  { shape: 'cascade', foliage: '#2F6650', background: '#E1EBEE' },
  { shape: 'round', foliage: '#7BA05B', background: '#EEF2DF' },
] as const;

/**
 * A square picture that fills its parent's width. A drawing for now; swap in <Image> when trees have
 * photos. The look is picked from the id, so each tree keeps the same drawing without storing it.
 */
export function TreePicture({ treeId }: { treeId: string }) {
  const charSum = [...treeId].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const picture = looks[charSum % looks.length];
  const { trunk, foliage } = drawings[picture.shape];
  return (
    <View style={[styles.square, { backgroundColor: picture.background }]}>
      <Svg width="100%" height="100%" viewBox="0 0 100 100">
        <Path d={trunk} stroke="#7A5638" strokeWidth={6} strokeLinecap="round" fill="none" />
        {foliage.map(([cx, cy, rx, ry], i) => (
          <Ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={picture.foliage} />
        ))}
        {/* The pot */}
        <Path d="M30 77 H74 L69 89 H35 Z" fill="#8A5A44" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  square: { width: '100%', aspectRatio: 1 },
});

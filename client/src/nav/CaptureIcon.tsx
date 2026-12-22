import Svg, { Circle, Path } from 'react-native-svg';

type Props = { size?: number; color?: string };

/**
 * Lucide's Flower2 icon with the stem and leaves removed, leaving only the flower head.
 * The petal path and center circle are copied from Lucide (ISC license) unchanged.
 */
export function CaptureIcon({ size = 24, color = 'currentColor' }: Props) {
  return (
    // Lucide draws on a 24x24 canvas with the head in the top part (around x 6–18, y 2–14).
    // This viewBox crops to just the head, so it fills the icon instead of floating at the top.
    <Svg
      width={size}
      height={size}
      viewBox="4 0 16 16"
      fill="none"
      stroke={color}
      // Cropping zooms the drawing in 1.5x, so a thinner stroke keeps the lines about as thick
      // as the other nav icons.
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
      <Circle cx={12} cy={8} r={2} />
    </Svg>
  );
}

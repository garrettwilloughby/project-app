/**
 * Builds the SVG outline of the floating bottom bar: a rounded rectangle whose top edge
 * dips into a curved "cradle" (notch) around the raised center button.
 *
 * Coordinates: (0, 0) is the bar's top-left corner, y grows downward.
 * The center button's middle sits exactly on the top edge (y = 0), so half of it pokes above the bar.
 *
 *      ________________        ________________
 *     /                \______/                \     <- top edge with the notch
 *    |                                          |
 *     \________________________________________/
 */
export type NotchedBarShape = {
  width: number;
  height: number;
  /** Corner radius of the bar. */
  radius: number;
  /** Radius of the center button. */
  circleRadius: number;
  /** Space between the button and the notch edge. */
  gap: number;
};

export function notchedBarPath({ width, height, radius, circleRadius, gap }: NotchedBarShape) {
  const cx = width / 2;
  const nr = circleRadius + gap; // notch radius: the circle plus the gap around it
  const shoulder = nr * 0.5; // how far before the dip the top edge starts curving down

  // Each half of the notch is one cubic Bézier curve (a smooth curve shaped by two "pull" points).
  // Left half goes from the flat top edge (cx - nr - shoulder, 0) down to the bottom of the dip (cx, nr).
  // Pull point 1 keeps the start flat (y = 0) so it blends into the top edge.
  // Pull point 2 keeps the bottom flat (y = nr) so the two halves meet smoothly.
  // The x positions (1.0 and 0.8 of nr) were tuned by sampling the curve: with a 32px button
  // and 6px gap, the closest the notch gets to the button is ~5px, so it never touches it.
  // (The gap widens near the top on purpose: that's the shoulder flaring out into the edge.)
  const startX = cx - nr - shoulder;
  const endX = cx + nr + shoulder;

  return [
    `M ${radius} 0`,
    `L ${startX} 0`,
    `C ${cx - nr} 0, ${cx - nr * 0.8} ${nr}, ${cx} ${nr}`, // left half of the dip
    `C ${cx + nr * 0.8} ${nr}, ${cx + nr} 0, ${endX} 0`, // right half (mirror image)
    `L ${width - radius} 0`,
    `A ${radius} ${radius} 0 0 1 ${width} ${radius}`, // top-right corner
    `L ${width} ${height - radius}`,
    `A ${radius} ${radius} 0 0 1 ${width - radius} ${height}`, // bottom-right corner
    `L ${radius} ${height}`,
    `A ${radius} ${radius} 0 0 1 0 ${height - radius}`, // bottom-left corner
    `L 0 ${radius}`,
    `A ${radius} ${radius} 0 0 1 ${radius} 0`, // top-left corner
    'Z',
  ].join(' ');
}

/**
 * Builds the SVG outline of the floating bottom bar: a rounded rectangle whose top edge
 * dips into a curved "cradle" (notch) around the raised center button.
 *
 * Coordinates: (0, 0) is the bar's top-left corner, y grows downward.
 * The center button's middle sits `sink` px below the top edge, so a bit less than half of it pokes above the bar.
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
  /** How far the button's middle sits below the bar's top edge. */
  sink: number;
  /** Radius of the rounded corners where the top edge bends into the notch. */
  shoulder: number;
};

export function notchedBarPath({
  width,
  height,
  radius,
  circleRadius,
  gap,
  sink,
  shoulder,
}: NotchedBarShape) {
  const cx = width / 2;
  const nr = circleRadius + gap; // notch radius: the button plus the gap around it
  const f = shoulder; // radius of the small rounded "shoulders" where the top edge bends into the notch

  // The notch is an exact circle centered on the button, (cx, sink), so the gap is the same all
  // the way around for any sink value. Each shoulder is a small circle that touches both the top
  // edge (its center sits f below it) and the notch circle. Two touching circles have centers
  // exactly (nr + f) apart, which gives the shoulder's x position by Pythagoras:
  const dx = Math.sqrt((nr + f) ** 2 - (sink - f) ** 2);

  // Where a shoulder meets the notch: on the line between the two centers, f from the shoulder's center.
  const tx = dx * (nr / (nr + f)); // horizontal distance from cx
  const ty = sink + (f - sink) * (nr / (nr + f));

  // If those meeting points are above the button's middle, the notch wraps more than halfway
  // around it, which SVG needs to know (the "large arc" flag).
  const largeArc = ty < sink ? 1 : 0;

  return [
    `M ${radius} 0`,
    `L ${cx - dx} 0`,
    `A ${f} ${f} 0 0 1 ${cx - tx} ${ty}`, // left shoulder, bending down
    `A ${nr} ${nr} 0 ${largeArc} 0 ${cx + tx} ${ty}`, // the notch, around under the button
    `A ${f} ${f} 0 0 1 ${cx + dx} 0`, // right shoulder, back up to the top edge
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

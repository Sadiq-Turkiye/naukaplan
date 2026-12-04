/** True 30° isometric projection for the Power-to-X scene.
 *
 *  World axes: x runs to the lower right, y to the lower left, z straight up.
 *  The angles and the unit size are taken from the source illustration — its
 *  ground plane measures 68.1 x 60.5 world units at 15 px per unit, which is
 *  what makes the platform and every object land where they do in the original.
 */

export const UNIT = 15;
const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

export function pt(x, y, z = 0) {
  return [(x - y) * COS30 * UNIT, ((x + y) * SIN30 - z) * UNIT];
}

const round = (value) => Math.round(value * 100) / 100;
const coord = (p) => `${round(p[0])} ${round(p[1])}`;

export const poly = (...points) => `M${points.map(coord).join('L')}Z`;

/** The three visible faces of an axis-aligned block. */
export function box(x, y, z, w, d, h) {
  return {
    top: poly(pt(x, y, z + h), pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x, y + d, z + h)),
    right: poly(pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x + w, y + d, z), pt(x + w, y, z)),
    left: poly(pt(x, y + d, z + h), pt(x + w, y + d, z + h), pt(x + w, y + d, z), pt(x, y + d, z)),
  };
}

/** Upright cylinder: an elliptical lid and the barrel below it. A world circle
 *  of radius r projects to rx = r·√2·cos30·UNIT, ry = rx·tan30. */
export function cyl(x, y, z, r, h) {
  const [cx, cy] = pt(x, y, z + h);
  const rx = r * Math.SQRT2 * COS30 * UNIT;
  const ry = r * Math.SQRT2 * SIN30 * UNIT;
  const foot = cy + h * UNIT;
  return {
    cx,
    cy,
    rx,
    ry,
    barrel: `M${round(cx - rx)} ${round(cy)}L${round(cx - rx)} ${round(foot)}`
      + `A${round(rx)} ${round(ry)} 0 0 0 ${round(cx + rx)} ${round(foot)}`
      + `L${round(cx + rx)} ${round(cy)}Z`,
  };
}

/** A flat quad on the ground plane, or on top of the platform. */
export const plane = (x, y, w, d, z = 0) =>
  poly(pt(x, y, z), pt(x + w, y, z), pt(x + w, y + d, z), pt(x, y + d, z));

/** Open polyline through world points — the straight flow routes. */
export const route = (points) => `M${points.map((p) => coord(pt(...p))).join('L')}`;

/** The same polyline drawn as a sine wave along its length, which is how the
 *  original marks a water stream. Amplitude and wavelength are in screen px. */
export function wave(points, amplitude = 3.4, wavelength = 15) {
  const screen = points.map((p) => pt(...p));
  const out = [];
  let travelled = 0;
  for (let i = 0; i < screen.length - 1; i += 1) {
    const [x1, y1] = screen[i];
    const [x2, y2] = screen[i + 1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const span = Math.hypot(dx, dy);
    if (!span) continue;
    const ux = dx / span;
    const uy = dy / span;
    const steps = Math.max(2, Math.round(span / 2.5));
    for (let s = 0; s <= steps; s += 1) {
      const along = (span * s) / steps;
      const offset = amplitude * Math.sin((2 * Math.PI * (travelled + along)) / wavelength);
      out.push([x1 + ux * along - uy * offset, y1 + uy * along + ux * offset]);
    }
    travelled += span;
  }
  return `M${out.map(coord).join('L')}`;
}

/** Screen angle of the two ground axes, for text that runs with the grid. */
export const ANGLE_X = 30;    // reads down to the right, along +x
export const ANGLE_Y = -30;   // reads up to the right, along -y

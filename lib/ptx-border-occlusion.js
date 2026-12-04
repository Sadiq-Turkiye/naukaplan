// Sample only the small areas where opaque moving objects cross the back rim.
// The pale plumes remain behind the red perimeter highlight.
export const BORDER_PROBES = [
  { name: 'turbine', x: 248, y: 242, width: 84, height: 88, start: 264, end: 326, slope: -0.57706457, intercept: 454.92085 },
  { name: 'aircraft', x: 1480, y: 290, width: 160, height: 125, start: 1498, end: 1613, slope: 0.57692015, intercept: -548.53305 },
];

export function borderOcclusionPath(pixels, probe) {
  const hits = [];
  const pixel = (x, y) => {
    const offset = ((Math.round(y) - probe.y) * probe.width + x - probe.x) * 4;
    return [pixels[offset], pixels[offset + 1], pixels[offset + 2]];
  };
  const foreground = (x, y, dark = false) => {
    const [r, g, b] = pixel(x, y);
    // Red edge antialiasing must never be mistaken for a foreground object.
    if (Math.abs(r - g) > 20) return false;
    return dark ? r < 218 && g < 220 && b < 210 : r < 237 && g < 238 && b < 230;
  };
  for (let x = probe.start; x <= probe.end; x++) {
    const y = probe.slope * x + probe.intercept;
    if (probe.name === 'aircraft') {
      const tail = [-5, -4, -3, -2, -1].some(dy => {
        const [r, g, b] = pixel(x, y + dy);
        return r < 210 && g < 210 && b < 200;
      });
      const whiteBody = dy => {
        const [r, g, b] = pixel(x, y + dy);
        return r > 222 && g > 222 && b > 213;
      };
      // White aircraft surfaces contrast against the gray inside of the rim.
      const wing = whiteBody(2) && [4, 5, 6, 7, 8].filter(whiteBody).length >= 3;
      if (tail || wing) hits.push(x);
    } else {
      const body = [-9, -8, -7, -6].filter(dy => foreground(x, y + dy)).length >= 3;
      const tip = [-4, -3].every(dy => foreground(x, y + dy, true));
      if (body || tip) hits.push(x);
    }
  }
  const runs = [];
  for (const x of hits) {
    if (runs.length && x - runs.at(-1)[1] <= 3) runs.at(-1)[1] = x;
    else runs.push([x, x]);
  }
  return runs.filter(([a, b]) => probe.name === 'aircraft' || b > a).map(([a, b]) => {
    const left = a - 3, right = b + 3;
    const y1 = probe.slope * left + probe.intercept;
    const y2 = probe.slope * right + probe.intercept;
    return `M${left},${y1 - 6}L${right},${y2 - 6}L${right},${y2 + 6}L${left},${y1 + 6}Z`;
  }).join('');
}

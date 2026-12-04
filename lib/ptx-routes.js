import { pt } from './iso.js';

const EPSILON = 0.001;
const subtract = (a, b) => [a[0] - b[0], a[1] - b[1]];
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const pointKey = (point) => point.map((value) => value.toFixed(3)).join(',');

/** Follow only the continuous shared bus from its common source or sink.
 * Matching node ids alone do not make a later geometric crossing a junction. */
function sharedCorridor(first, second) {
  const segments = [];
  if (distance(first[0], second[0]) > EPSILON) return segments;
  let point = first[0];
  let a = 1;
  let b = 1;
  while (a < first.length && b < second.length) {
    const r = subtract(first[a], point);
    const s = subtract(second[b], point);
    const rLength = Math.hypot(...r);
    const sLength = Math.hypot(...s);
    if (rLength < EPSILON) { a += 1; continue; }
    if (sLength < EPSILON) { b += 1; continue; }
    if (Math.abs(cross(r, s)) / (rLength * sLength) > EPSILON
      || r[0] * s[0] + r[1] * s[1] <= 0) break;
    const next = rLength <= sLength ? first[a] : second[b];
    segments.push([point, next]);
    point = next;
    if (rLength <= sLength + EPSILON) a += 1;
    if (sLength <= rLength + EPSILON) b += 1;
  }
  return segments;
}

const onSegment = (point, [start, end]) => (
  Math.abs(distance(start, point) + distance(point, end) - distance(start, end)) < EPSILON
);

/** Screen-space crossings: an underpass is a gap, never an implied junction. */
export function routeCrossings(connections) {
  const gaps = new Map(connections.map((connection) => [connection.id, []]));
  const junctions = new Map();
  const paths = connections.map((connection) => connection.points.map((point) => pt(...point)));
  for (let a = 0; a < paths.length; a += 1) {
    for (let b = a + 1; b < paths.length; b += 1) {
      const corridor = connections[a].from === connections[b].from
        ? sharedCorridor(paths[a], paths[b])
        : connections[a].to === connections[b].to
          ? sharedCorridor([...paths[a]].reverse(), [...paths[b]].reverse())
          : [];
      const endpoints = [paths[a][0], paths[a].at(-1), paths[b][0], paths[b].at(-1)];
      const branch = corridor.at(-1)?.[1];
      if (branch && !endpoints.some((end) => distance(end, branch) < EPSILON)) {
        junctions.set(pointKey(branch), branch);
      }
      for (let i = 1; i < paths[a].length; i += 1) {
        for (let j = 1; j < paths[b].length; j += 1) {
          const p = paths[a][i - 1];
          const q = paths[b][j - 1];
          const r = subtract(paths[a][i], p);
          const s = subtract(paths[b][j], q);
          const denominator = cross(r, s);
          if (Math.abs(denominator) < 0.001) continue;
          const t = cross(subtract(q, p), s) / denominator;
          const u = cross(subtract(q, p), r) / denominator;
          if (t < -0.001 || t > 1.001 || u < -0.001 || u > 1.001) continue;
          const point = [p[0] + t * r[0], p[1] + t * r[1]];
          if (corridor.some((segment) => onSegment(point, segment))) continue;
          if (!endpoints.some((end) => distance(end, point) < 10)) {
            const underpass = gaps.get(connections[a].id);
            if (!underpass.some((gap) => distance(gap, point) < EPSILON)) underpass.push(point);
          }
        }
      }
    }
  }
  return { gaps, junctions: [...junctions.values()] };
}

/* The module grid that anchors each hero.
 *
 * Every square lands in turn, then drifts on its own long loop — each carries
 * a distinct distance and period so the grid never settles into one
 * synchronised pulse. Motion is disabled under prefers-reduced-motion.
 */

const LAYOUTS = {
  contact: {
    viewBox: '0 0 340 320',
    modules: [
      { x: 0, y: 0, s: 92, fill: 'var(--red)', dy: -7, t: 7 },
      { x: 108, y: 0, s: 92, stroke: 'var(--ink)', dy: 5, t: 9 },
      { x: 216, y: 0, s: 44, fill: 'var(--ink)', dy: -5, t: 6.5 },
      { x: 0, y: 108, s: 44, fill: 'var(--ink)', dy: 6, t: 8 },
      { x: 60, y: 108, s: 92, stroke: 'var(--red)', dy: -6, t: 7.5 },
      { x: 168, y: 108, s: 92, fill: 'var(--red)', opacity: 0.16, dy: 7, t: 10 },
      { x: 276, y: 108, s: 44, stroke: 'var(--ink)', dy: -4, t: 6 },
      { x: 0, y: 216, s: 92, stroke: 'var(--ink)', dy: 5, t: 8.5 },
      { x: 108, y: 216, s: 44, fill: 'var(--red)', dy: -6, t: 7 },
      { x: 168, y: 264, s: 44, fill: 'var(--ink)', dy: 4, t: 9.5 },
      { x: 228, y: 216, s: 92, fill: 'var(--red)', dy: -5, t: 8 },
    ],
  },
  /* Mirrored composition: weight sits to the right, stepping down to the left. */
  about: {
    viewBox: '0 0 340 300',
    modules: [
      { x: 248, y: 0, s: 92, fill: 'var(--red)', dy: -7, t: 7.5 },
      { x: 140, y: 0, s: 92, stroke: 'var(--ink)', dy: 5, t: 9 },
      { x: 96, y: 0, s: 30, fill: 'var(--ink)', dy: -4, t: 6 },
      { x: 248, y: 108, s: 44, fill: 'var(--ink)', dy: 6, t: 8 },
      { x: 140, y: 108, s: 92, fill: 'var(--red)', opacity: 0.16, dy: 7, t: 10 },
      { x: 32, y: 108, s: 92, stroke: 'var(--red)', dy: -6, t: 7 },
      { x: 248, y: 168, s: 92, stroke: 'var(--ink)', dy: 5, t: 8.5 },
      { x: 140, y: 216, s: 44, fill: 'var(--red)', dy: -5, t: 7 },
      { x: 84, y: 216, s: 30, fill: 'var(--ink)', dy: 4, t: 9.5 },
      { x: 0, y: 216, s: 44, fill: 'var(--red)', dy: -6, t: 6.5 },
    ],
  },
  /* Stepped diagonal: heavier at the top-left, thinning toward the corner. */
  services: {
    viewBox: '0 0 340 300',
    modules: [
      { x: 0, y: 0, s: 92, fill: 'var(--red)', dy: -7, t: 7 },
      { x: 108, y: 0, s: 44, fill: 'var(--ink)', dy: 5, t: 8.5 },
      { x: 168, y: 0, s: 92, stroke: 'var(--ink)', dy: -5, t: 9 },
      { x: 0, y: 108, s: 44, stroke: 'var(--red)', dy: 6, t: 7.5 },
      { x: 60, y: 108, s: 92, fill: 'var(--red)', opacity: 0.16, dy: -6, t: 10 },
      { x: 168, y: 108, s: 44, fill: 'var(--red)', dy: 5, t: 6.5 },
      { x: 228, y: 108, s: 92, stroke: 'var(--ink)', dy: -4, t: 8 },
      { x: 60, y: 216, s: 30, fill: 'var(--ink)', dy: 4, t: 9 },
      { x: 108, y: 216, s: 92, fill: 'var(--red)', dy: -6, t: 7 },
      { x: 228, y: 216, s: 44, fill: 'var(--ink)', dy: 5, t: 8 },
    ],
  },
};

export default function ModuleGrid({ variant = 'contact' }) {
  const { viewBox, modules } = LAYOUTS[variant];
  return (
    <div className="modules" aria-hidden="true">
      <svg viewBox={viewBox} fill="none">
        {modules.map((module, index) => (
          <g className="module" key={`${module.x}-${module.y}`} style={{ '--d': `${index * 75}ms`, '--dy': `${module.dy}px`, '--t': `${module.t * 0.75}s` }}>
            <rect x={module.x} y={module.y} width={module.s} height={module.s} fill={module.fill || 'none'} stroke={module.stroke} strokeWidth={module.stroke ? 2 : undefined} opacity={module.opacity} />
          </g>
        ))}
      </svg>
    </div>
  );
}

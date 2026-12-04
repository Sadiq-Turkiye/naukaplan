const COLS = 19;
const ROWS = 11;

const FLOW_PATHS = [
  'M-80 92C176 104 329 48 545 60s358 56 518 51 282-27 425 1',
  'M-90 137c244 9 385-42 570-30 169 11 263 62 425 64 184 2 294-48 494-17',
  'M-90 184c227 3 339-25 453-64 92-31 178-24 273 24 117 59 223 88 360 46 140-43 257-35 413 10',
  'M-95 235c222 0 330-8 434-70 87-52 173-51 272 8 112 67 211 113 356 61 144-52 255-30 392 15',
  'M-95 290c218 0 329 8 435-61 92-60 181-69 286 1 105 70 202 124 348 68 143-55 252-32 399 10',
  'M-90 348c226 4 344 23 451-42 99-60 189-67 292 1 110 73 213 117 357 66 137-48 249-33 372 2',
  'M-85 410c240 8 359 32 478-18 111-47 194-49 299 4 119 60 223 89 361 51 125-35 226-28 341-3',
  'M-80 474c258 13 384 39 514 8 116-28 206-29 315 8 125 42 225 61 350 37 108-21 198-18 298-3',
];

const TERRAIN_TONES = ['#f3efed', '#e3dcda', '#cec4c0', '#afa29d', '#897b76', '#645753', '#443936'];

function gaussian(value, centre, spread) {
  return Math.exp(-((value - centre) ** 2) / (2 * spread ** 2));
}

function elevation(column, row) {
  const mainPeak = 258 * gaussian(column, 6.15, 1.45) * gaussian(row, 4.7, 1.5);
  const eastPeak = 174 * gaussian(column, 13.9, 1.65) * gaussian(row, 5.15, 1.55);
  const saddle = 103 * gaussian(column, 10.1, 2.3) * gaussian(row, 5.7, 1.7);
  const westRise = 63 * gaussian(column, 2.4, 1.8) * gaussian(row, 6.2, 1.8);
  return mainPeak + eastPeak + saddle + westRise;
}

function project(column, row) {
  return {
    x: 60 + column * 72 + (row - 5) * 10,
    y: 174 + row * 40 - elevation(column, row),
  };
}

function pointString(points) {
  return points.map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

function terrainCells() {
  const cells = [];

  for (let row = 0; row < ROWS - 1; row += 1) {
    for (let column = 0; column < COLS - 1; column += 1) {
      const corners = [
        project(column, row),
        project(column + 1, row),
        project(column + 1, row + 1),
        project(column, row + 1),
      ];
      const riseX = elevation(column + 1, row) - elevation(column, row);
      const riseY = elevation(column, row + 1) - elevation(column, row);
      const light = riseX * -.018 + riseY * .01;
      const texture = ((column * 5 + row * 3) % 4) * .32;
      const tone = Math.max(0, Math.min(TERRAIN_TONES.length - 1, Math.round(3 + light + texture)));

      cells.push({ key: `${column}-${row}`, points: pointString(corners), fill: TERRAIN_TONES[tone] });
    }
  }

  return cells;
}

const CELLS = terrainCells();
const BACK_LEFT = project(0, 0);
const BACK_RIGHT = project(COLS - 1, 0);
const FRONT_RIGHT = project(COLS - 1, ROWS - 1);
const FRONT_LEFT = project(0, ROWS - 1);

export default function CfdHeroVisual() {
  return (
    <svg className="hp-cfd-scene" viewBox="70 0 1260 654" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="hp-cfd-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f3f1" />
          <stop offset="1" stopColor="#e9e2df" />
        </linearGradient>
        <linearGradient id="hp-cfd-flow-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1400" y2="0">
          <stop offset="0" stopColor="#8f181c" stopOpacity=".55" />
          <stop offset=".28" stopColor="#b82025" />
          <stop offset=".62" stopColor="#dc4c51" />
          <stop offset="1" stopColor="#b82025" stopOpacity=".72" />
        </linearGradient>
        <radialGradient id="hp-cfd-particle" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".3" stopColor="#ef777b" />
          <stop offset="1" stopColor="#b82025" stopOpacity="0" />
        </radialGradient>
        <filter id="hp-cfd-shadow" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        {FLOW_PATHS.map((path, index) => <path id={`hp-cfd-flow-${index}`} pathLength="100" d={path} key={path} />)}
      </defs>

      <ellipse className="hp-cfd-ground-shadow" cx="708" cy="594" rx="578" ry="30" filter="url(#hp-cfd-shadow)" />
      <polygon
        className="hp-cfd-base-plane"
        points={pointString([BACK_LEFT, BACK_RIGHT, FRONT_RIGHT, FRONT_LEFT])}
      />

      <g className="hp-cfd-mesh">
        {CELLS.map((cell) => (
          <polygon className="hp-cfd-cell" points={cell.points} fill={cell.fill} key={cell.key} />
        ))}
      </g>

      <path
        className="hp-cfd-front-face"
        d={`M${FRONT_LEFT.x.toFixed(1)} ${FRONT_LEFT.y.toFixed(1)}L${FRONT_RIGHT.x.toFixed(1)} ${FRONT_RIGHT.y.toFixed(1)}L${(FRONT_RIGHT.x - 8).toFixed(1)} 620L${(FRONT_LEFT.x + 8).toFixed(1)} 620Z`}
      />
      <path
        className="hp-cfd-perimeter"
        d={`M${BACK_LEFT.x} ${BACK_LEFT.y}L${BACK_RIGHT.x} ${BACK_RIGHT.y}L${FRONT_RIGHT.x} ${FRONT_RIGHT.y}L${FRONT_LEFT.x} ${FRONT_LEFT.y}Z`}
      />

      <g className="hp-cfd-wind-lines">
        {FLOW_PATHS.map((_, index) => (
          <use className="hp-cfd-wind-base" href={`#hp-cfd-flow-${index}`} key={`base-${index}`} />
        ))}
        {FLOW_PATHS.map((_, index) => (
          <use
            className="hp-cfd-wind-pulse"
            href={`#hp-cfd-flow-${index}`}
            key={`pulse-${index}`}
            style={{ animationDelay: `${index * -1.15}s`, animationDuration: `${9.5 + (index % 3) * 1.8}s` }}
          />
        ))}
      </g>

      <g className="hp-cfd-particles">
        {[1, 3, 5, 7].map((pathIndex, index) => (
          <circle className="hp-cfd-particle" r={index % 2 ? 8 : 6.5} fill="url(#hp-cfd-particle)" key={pathIndex}>
            <animateMotion dur={`${13 + index * 1.7}s`} begin={`${index * -3.1}s`} repeatCount="indefinite">
              <mpath href={`#hp-cfd-flow-${pathIndex}`} />
            </animateMotion>
          </circle>
        ))}
      </g>

      <g className="hp-cfd-legend" transform="translate(1168 565)">
        <text x="0" y="-18">FLOW VELOCITY</text>
        {[0, 1, 2, 3].map((step) => <rect x={step * 43} y="0" width="34" height="5" opacity={.35 + step * .2} key={step} />)}
      </g>
    </svg>
  );
}

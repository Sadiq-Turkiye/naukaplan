import styles from '@/components/home/PtxEcosystem.module.css';
import { PTX_BADGE_RADIUS, PTX_CONNECTIONS, PTX_NODES, PTX_ZONES } from '@/lib/system';
import { ANGLE_Y, box, cyl, plane, poly, pt, route } from '@/lib/iso';
import { routeCrossings } from '@/lib/ptx-routes';

const GROUND = 1.8;
const PLATFORM = { width: 98, depth: 60, height: GROUND };
const PHASE_START = { 2: 0.55, 3: 1.4, 4: 2.8, 5: 4.2 };
const PHASE_STAGGER = { 2: 0.85, 3: 1, 4: 1.45, 5: 1.05 };
const NOOP = () => {};
const CROSSINGS = routeCrossings(PTX_CONNECTIONS);
const BADGE_IDS = new Set(PTX_NODES.filter(node => node.object.kind === 'process-node').map(node => node.id));
const CENTRAL_ARROW_TARGETS = new Set(['hydrogen', 'ammonia-synthesis', 'ammonia', 'ptx-synthesis', 'synthetic-hydrocarbons']);
const ARROW_OWNERS = new Map();
PTX_CONNECTIONS.filter(connection => connection.arrow).forEach(connection => {
  const key = connection.points.at(-1).map(value => value.toFixed(4)).join(',');
  if (!ARROW_OWNERS.has(key)) ARROW_OWNERS.set(key, connection.id);
});

function entranceDelay(phase, delay = 0, offset = 0) {
  return `${PHASE_START[phase] + delay * PHASE_STAGGER[phase] + offset}s`;
}

function Block({ x, y, z = GROUND, w, d, h, tone = 'pale' }) {
  const faces = box(x, y, z, w, d, h);
  return (
    <g className={`${styles.solid} ${styles[`tone${tone[0].toUpperCase()}${tone.slice(1)}`] || ''}`}>
      <path className={styles.faceRight} d={faces.right} />
      <path className={styles.faceLeft} d={faces.left} />
      <path className={styles.faceTop} d={faces.top} />
    </g>
  );
}

function Cylinder({ x, y, z = GROUND, r, h, tone = 'pale' }) {
  const shape = cyl(x, y, z, r, h);
  return (
    <g className={`${styles.solid} ${styles[`tone${tone[0].toUpperCase()}${tone.slice(1)}`] || ''}`}>
      <path className={styles.faceLeft} d={shape.barrel} />
      <ellipse className={styles.faceTop} cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} />
    </g>
  );
}

function ProcessNode({ x, y, badge }) {
  const shape = cyl(x, y, GROUND, PTX_BADGE_RADIUS, 0);
  const width = badge === 'bolt' ? 24 : badge.length > 3 ? 36 : badge.length === 3 ? 30 : 24;
  return (
    <g>
      <ellipse className={styles.nodePad} cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} />
      <g transform={`translate(${shape.cx} ${shape.cy - 27})`}>
        <rect className={styles.nodeChip} x={-width} y="-19" width={width * 2} height="38" rx="4" />
        {badge === 'bolt' ? (
          <path className={styles.nodeBolt} d="M3 -12 L-8 1.5 L-1.5 1.5 L-4 12 L8 -2 L1 -2 Z" />
        ) : (
          <text className={styles.nodeChipText} y="8">{badge}</text>
        )}
      </g>
    </g>
  );
}

function Turbine({ x, y }) {
  const [hubX, hubY] = pt(x, y, GROUND + 13);
  const blade = (degrees) => {
    const radians = (degrees * Math.PI) / 180;
    const dx = Math.cos(radians);
    const dy = Math.sin(radians);
    return poly(
      [hubX - dy * 2.3, hubY + dx * 2.3],
      [hubX + dx * 66 - dy * 1.1, hubY + dy * 66 + dx * 1.1],
      [hubX + dx * 66 + dy * 1.1, hubY + dy * 66 - dx * 1.1],
      [hubX + dy * 2.3, hubY - dx * 2.3],
    );
  };
  return (
    <g>
      <Cylinder x={x} y={y} r={0.38} h={13} />
      <g className={styles.turbineBlades} style={{ '--rotor-x': `${hubX}px`, '--rotor-y': `${hubY}px` }}>
        <path d={blade(-92)} />
        <path d={blade(30)} />
        <path d={blade(150)} />
      </g>
      <circle className={styles.turbineHub} cx={hubX} cy={hubY} r="5" />
    </g>
  );
}

function Solar({ x, y }) {
  return (
    <g>
      <Block x={x + 0.6} y={y + 1.4} w={0.4} d={0.4} h={1.3} />
      <Block x={x + 4.4} y={y + 1.4} w={0.4} d={0.4} h={1.3} />
      <path className={styles.solarPanel} d={plane(x, y, 5.4, 3.4, GROUND + 1.3)} />
      {[1.35, 2.7, 4.05].map((offset) => (
        <path key={offset} className={styles.solarRule} d={route([[x + offset, y, GROUND + 1.32], [x + offset, y + 3.4, GROUND + 1.32]])} />
      ))}
    </g>
  );
}

function Hydro({ x, y }) {
  const [centerX, centerY] = pt(x, y, GROUND + 3);
  return (
    <g>
      <path className={styles.waterChannel} d={plane(x - 1.4, y - 1, 3.1, 4, GROUND + 0.05)} />
      <Block x={x - 0.6} y={y - 0.6} w={1.2} d={1.2} h={2.4} />
      <g className={styles.hydroRotorGroup}>
        <circle className={styles.hydroRotor} cx={centerX} cy={centerY} r="15" />
        {Array.from({ length: 8 }, (_, index) => (
          <path key={`paddle-${index}`} className={styles.rotorPaddle}
            transform={`rotate(${index * 45} ${centerX} ${centerY})`}
            d={`M${centerX - 3} ${centerY - 13}h6v-7h-6Z`} />
        ))}
        {[0, 45, 90, 135].map((degrees) => {
          const radians = (degrees * Math.PI) / 180;
          return (
            <path
              key={degrees}
              className={styles.hydroSpoke}
              d={`M${(centerX - Math.cos(radians) * 15).toFixed(1)} ${(centerY - Math.sin(radians) * 7.5).toFixed(1)}L${(centerX + Math.cos(radians) * 15).toFixed(1)} ${(centerY + Math.sin(radians) * 7.5).toFixed(1)}`}
            />
          );
        })}
      </g>
    </g>
  );
}

function Geothermal({ x, y }) {
  const [centerX, centerY] = pt(x, y, GROUND);
  return (
    <g>
      <g className={styles.geothermalGlow}>
        {Array.from({ length: 9 }, (_, index) => {
          const radians = ((index * 22.5 - 180) * Math.PI) / 180;
          return <path key={index} d={`M${(centerX + Math.cos(radians) * 23).toFixed(1)} ${(centerY + Math.sin(radians) * 12).toFixed(1)}L${(centerX + Math.cos(radians) * 34).toFixed(1)} ${(centerY + Math.sin(radians) * 17).toFixed(1)}`} />;
        })}
      </g>
      <ellipse className={styles.geothermalBase} cx={centerX} cy={centerY} rx="21" ry="10.5" />
      <path className={styles.geothermalDome} d={`M${centerX - 21} ${centerY}A21 21 0 0 1 ${centerX + 21} ${centerY}Z`} />
    </g>
  );
}

function Battery({ x, y }) {
  const [markX, markY] = pt(x + 1.8, y + 1.5, GROUND + 3.4);
  return (
    <g>
      <Block x={x} y={y} w={3.6} d={3} h={3.4} tone="unit" />
      <Block x={x + 1.45} y={y + 1.1} z={GROUND + 3.4} w={0.7} d={0.8} h={0.55} tone="accent" />
      <path className={styles.batteryBolt} d={`M${markX + 2} ${markY - 13}l-12 14h7l-4 13 14-17h-7z`} />
    </g>
  );
}

function Electrolyser({ x, y }) {
  return (
    <g>
      <Cylinder x={x + 1} y={y + 1.3} r={0.95} h={7.4} />
      <Cylinder x={x + 3.3} y={y + 1.3} r={0.95} h={7.4} />
      <Block x={x} y={y + 2.8} w={4.8} d={3.2} h={3} tone="unit" />
      {[0.8, 1.5, 2.2].map((offset) => (
        <path key={offset} className={styles.lightDetail} d={route([[x, y + 6, GROUND + offset], [x + 4.8, y + 6, GROUND + offset]])} />
      ))}
    </g>
  );
}

function WaterWorks({ x, y }) {
  return (
    <g>
      <Block x={x} y={y} w={3.4} d={2.6} h={2.2} tone="plant" />
      <Cylinder x={x + 4.6} y={y + 0.8} r={1.15} h={3.2} tone="unit" />
      <Cylinder x={x + 6.9} y={y + 1.4} r={1.15} h={2.8} tone="unit" />
    </g>
  );
}

function AirSeparation({ x, y }) {
  return (
    <g>
      <Block x={x} y={y + 1.7} w={4.8} d={3.2} h={2.4} tone="unit" />
      <Cylinder x={x + 0.8} y={y} r={0.72} h={6.7} />
      <Cylinder x={x + 2.5} y={y + 0.2} r={0.72} h={5.8} />
      <Cylinder x={x + 4.1} y={y + 0.4} r={0.72} h={5} />
    </g>
  );
}

function Dac({ x, y }) {
  return (
    <g>
      <Block x={x} y={y} w={4.2} d={3} h={3} tone="unit" />
      {[1, 2.2, 3.2].map((offset) => {
        const [fanX, fanY] = pt(x + offset, y + 3, GROUND + 1.6);
        return <circle key={offset} className={styles.vent} cx={fanX} cy={fanY} r="8" />;
      })}
    </g>
  );
}

function Ccu({ x, y }) {
  const [heapX, heapY] = pt(x + 1.4, y + 1.4, GROUND);
  return (
    <g>
      <path className={styles.carbonHeap} d={`M${pt(x, y + 1.4, GROUND)[0]} ${pt(x, y + 1.4, GROUND)[1]}L${heapX} ${heapY - 26}L${pt(x + 2.8, y + 1.4, GROUND)[0]} ${pt(x + 2.8, y + 1.4, GROUND)[1]}Z`} />
      <Cylinder x={x + 4.2} y={y + 0.6} r={1.2} h={2.2} />
      <Cylinder x={x + 6.4} y={y + 1.6} r={1} h={1.8} tone="unit" />
    </g>
  );
}

function Train({ x, y, columns = 3 }) {
  return (
    <g>
      {Array.from({ length: columns }, (_, index) => (
        <Cylinder key={index} x={x + index * 1.7} y={y} r={0.75} h={8.5 - index * 1.1} />
      ))}
      <Block x={x - 0.6} y={y + 1.9} w={4.6} d={2.8} h={1.8} tone="unit" />
      {[0.45, 0.9, 1.35].map((height) => (
        <path key={height} className={styles.lightDetail} d={route([[x - 0.6, y + 4.7, GROUND + height], [x + 4, y + 4.7, GROUND + height]])} />
      ))}
      <path className={styles.equipmentPipe} d={route([[x, y, GROUND + 5], [x + 3.4, y, GROUND + 5], [x + 3.4, y + 1.9, GROUND + 5], [x + 3.4, y + 1.9, GROUND + 1.8]])} />
    </g>
  );
}

function House({ x, y }) {
  const ridgeA = pt(x + 1.6, y, GROUND + 4);
  const ridgeB = pt(x + 1.6, y + 3.2, GROUND + 4);
  return (
    <g>
      <Block x={x} y={y} w={3.2} d={3.2} h={2.4} />
      <path className={styles.roofRight} d={poly(ridgeA, ridgeB, pt(x + 3.2, y + 3.2, GROUND + 2.4), pt(x + 3.2, y, GROUND + 2.4))} />
      <path className={styles.roofLeft} d={poly(ridgeA, ridgeB, pt(x, y + 3.2, GROUND + 2.4), pt(x, y, GROUND + 2.4))} />
      <Cylinder x={x + 2.5} y={y + 0.8} z={GROUND + 2.8} r={0.3} h={1.6} tone="plant" />
    </g>
  );
}

function Mobility({ x, y }) {
  return (
    <g>
      <Block x={x} y={y} z={GROUND + 0.35} w={5.6} d={1.7} h={1.45} tone="unit" />
      {[0.5, 1.7, 2.9, 4.1].map((offset) => (
        <path key={offset} className={styles.vehicleWindow} d={poly(pt(x + offset, y + 1.71, GROUND + 1), pt(x + offset + 0.8, y + 1.71, GROUND + 1), pt(x + offset + 0.8, y + 1.71, GROUND + 1.55), pt(x + offset, y + 1.71, GROUND + 1.55))} />
      ))}
      {[0.8, 4.6].map((offset) => { const [cx, cy] = pt(x + offset, y + 1.72, GROUND + 0.3); return <ellipse key={offset} className={styles.wheel} cx={cx} cy={cy} rx="4" ry="5" />; })}
      <path className={styles.rail} d={route([[x - 0.8, y, GROUND], [x + 6.4, y, GROUND]])} />
      <path className={styles.rail} d={route([[x - 0.8, y + 1.8, GROUND], [x + 6.4, y + 1.8, GROUND]])} />
      <Block x={x + 1.2} y={y + 2.8} w={2.6} d={1.4} h={1.1} />
      <Block x={x + 1.8} y={y + 3} z={GROUND + 1.1} w={1.3} d={1} h={0.6} tone="unit" />
    </g>
  );
}

function Works({ x, y, stacks = 2, width = 4.4, silos = 0, chemical = false }) {
  return (
    <g>
      <Block x={x} y={y} w={width} d={3} h={3.2} tone="plant" />
      {Array.from({ length: stacks }, (_, index) => (
        <Cylinder key={index} x={x + 0.9 + index * 1.4} y={y + 0.9} z={GROUND + 3.2} r={0.34} h={2.8 - index * 0.6} tone="plant" />
      ))}
      {[0.6, 1.8, 3].filter((offset) => offset < width - 0.4).map((offset) => (
        <path key={offset} className={styles.vehicleWindow} d={poly(pt(x + offset, y + 3.01, GROUND + 1.2), pt(x + offset + 0.65, y + 3.01, GROUND + 1.2), pt(x + offset + 0.65, y + 3.01, GROUND + 2.3), pt(x + offset, y + 3.01, GROUND + 2.3))} />
      ))}
      {chemical && <g>
        <Cylinder x={x - 1.3} y={y + 0.8} r={0.65} h={6.8} tone="unit" />
        <Cylinder x={x - 1.3} y={y + 2.7} r={0.65} h={4.9} />
        <path className={styles.equipmentPipe} d={route([[x - 1.3, y + 0.8, GROUND + 5], [x + 0.5, y + 0.8, GROUND + 5], [x + 0.5, y + 2.7, GROUND + 5], [x + 0.5, y + 2.7, GROUND + 3.2]])} />
      </g>}
      {Array.from({ length: silos }, (_, index) => (
        <Cylinder key={`s${index}`} x={x + width + 1 + index * 2} y={y + 1.4} r={0.9} h={3.4} />
      ))}
    </g>
  );
}

function Farm({ x, y }) {
  const ridgeA = pt(x + 1.4, y, GROUND + 3.4);
  const ridgeB = pt(x + 1.4, y + 2.8, GROUND + 3.4);
  return (
    <g>
      <path className={styles.farmField} d={plane(x + 3.8, y - 0.4, 4.4, 3.6, GROUND + 0.03)} />
      {[0.9, 1.8, 2.7].map((offset) => (
        <path key={offset} className={styles.fieldRule} d={route([[x + 3.8, y - 0.4 + offset, GROUND + 0.04], [x + 8.2, y - 0.4 + offset, GROUND + 0.04]])} />
      ))}
      <Block x={x} y={y} w={2.8} d={2.8} h={2} />
      <path className={styles.roofRight} d={poly(ridgeA, ridgeB, pt(x + 2.8, y + 2.8, GROUND + 2), pt(x + 2.8, y, GROUND + 2))} />
      <path className={styles.roofLeft} d={poly(ridgeA, ridgeB, pt(x, y + 2.8, GROUND + 2), pt(x, y, GROUND + 2))} />
    </g>
  );
}

function Mine({ x, y }) {
  return (
    <g>
      <path className={styles.minePit} d={plane(x, y, 5, 3.6, GROUND + 0.03)} />
      <path className={`${styles.minePit} ${styles.mineDeep}`} d={plane(x + 0.9, y + 0.7, 3.2, 2.3, GROUND + 0.04)} />
      <path className={`${styles.minePit} ${styles.mineDeeper}`} d={plane(x + 1.7, y + 1.3, 1.6, 1.2, GROUND + 0.05)} />
      <Block x={x + 5.4} y={y + 1} w={2} d={1.2} h={1.1} tone="accent" />
    </g>
  );
}

function Sun({ x, y }) {
  const [centerX, centerY] = pt(x, y);
  return (
    <g className={styles.sun}>
      <circle cx={centerX} cy={centerY} r="27" />
      {Array.from({ length: 12 }, (_, index) => {
        const radians = (index * 30 * Math.PI) / 180;
        return <path key={index} d={`M${(centerX + Math.cos(radians) * 33).toFixed(1)} ${(centerY + Math.sin(radians) * 33).toFixed(1)}L${(centerX + Math.cos(radians) * 45).toFixed(1)} ${(centerY + Math.sin(radians) * 45).toFixed(1)}`} />;
      })}
    </g>
  );
}

function Droplet({ x, y }) {
  const [centerX, centerY] = pt(x, y);
  return <path className={styles.droplet} d={`M${centerX} ${centerY - 42}C${centerX + 27} ${centerY - 11} ${centerX + 22} ${centerY + 18} ${centerX} ${centerY + 18}C${centerX - 22} ${centerY + 18} ${centerX - 27} ${centerY - 11} ${centerX} ${centerY - 42}Z`} />;
}

function Cloud({ x, y }) {
  const [centerX, centerY] = pt(x, y);
  return (
    <g className={styles.cloud}>
      <circle cx={centerX - 20} cy={centerY + 4} r="15" />
      <circle cx={centerX + 2} cy={centerY - 9} r="21" />
      <circle cx={centerX + 24} cy={centerY + 4} r="16" />
      <rect x={centerX - 22} y={centerY - 2} width="48" height="17" />
    </g>
  );
}

function ResidueBin({ x, y }) {
  return (
    <g>
      <Block x={x} y={y} z={0} w={2.6} d={2.2} h={2} tone="plant" />
      <path className={styles.residue} d={plane(x + 0.3, y + 0.3, 2, 1.6, 2.2)} />
    </g>
  );
}

function Aircraft({ x, y, z }) {
  const outline = [[-3.4, 0], [-0.6, -0.35], [-1.5, -2.8], [-0.7, -2.8], [1.1, -0.4], [3.4, 0], [1.1, 0.4], [-0.7, 2.8], [-1.5, 2.8], [-0.6, 0.35]];
  const upper = outline.map(([dx, dy]) => pt(x + dx, y + dy, z));
  const lower = outline.map(([dx, dy]) => pt(x + dx, y + dy, z - 0.35));
  return (
    <g className={styles.aircraft}>
      <path className={styles.aircraftSide} d={poly(...lower)} />
      <path d={poly(...upper)} />
      <path className={styles.equipmentPipe} d={route([[x - 2.7, y, z + 0.08], [x + 2.2, y, z + 0.08]])} />
      <path className={styles.tailFin} d={poly(pt(x - 2.7, y, z), pt(x - 2.7, y, z + 1.2), pt(x - 1.4, y, z))} />
    </g>
  );
}

function Ship({ x, y }) {
  const deck = [[x, y], [x + 7.4, y], [x + 9, y + 1.5], [x + 7.4, y + 3], [x, y + 3]];
  return (
    <g>
      <path className={styles.hullSide} d={poly(pt(x, y + 3, GROUND), pt(x + 7.4, y + 3, GROUND), pt(x + 9, y + 1.5, GROUND), pt(x + 8, y + 1.5, GROUND - 1), pt(x + 6.9, y + 2.7, GROUND - 1), pt(x + 0.4, y + 2.7, GROUND - 1))} />
      <path className={styles.shipHull} d={poly(...deck.map(([dx, dy]) => pt(dx, dy, GROUND)))} />
      {[0.6, 2.4, 4.2].map((offset) => <Block key={offset} x={x + offset} y={y + 0.5} w={1.5} d={1.8} h={1} tone="unit" />)}
      <Block x={x + 6.1} y={y + 0.8} w={1.3} d={1.4} h={2.3} />
      <path className={styles.vehicleWindow} d={poly(pt(x + 6.25, y + 2.21, GROUND + 1.5), pt(x + 7.2, y + 2.21, GROUND + 1.5), pt(x + 7.2, y + 2.21, GROUND + 2), pt(x + 6.25, y + 2.21, GROUND + 2))} />
    </g>
  );
}

function NoFossil({ x, y }) {
  const [centerX, centerY] = pt(x, y);
  const can = cyl(x, y, 0, 1.2, 2.4);
  return (
    <g className={styles.noFossil}>
      <path className={styles.fossilCan} d={can.barrel} />
      <ellipse className={styles.fossilCan} cx={can.cx} cy={can.cy} rx={can.rx} ry={can.ry} />
      <circle cx={centerX} cy={centerY - 16} r="24" />
      <path d={`M${centerX - 17} ${centerY - 1}L${centerX + 17} ${centerY - 31}`} />
    </g>
  );
}

function NodeVisual({ node }) {
  const object = node.object;
  switch (object.kind) {
    case 'sun': return <Sun {...object} />;
    case 'turbine': return <Turbine {...object} />;
    case 'solar': return <Solar {...object} />;
    case 'hydro': return <Hydro {...object} />;
    case 'geothermal': return <Geothermal {...object} />;
    case 'process-node': return <ProcessNode {...object} />;
    case 'battery': return <Battery {...object} />;
    case 'droplet': return <Droplet {...object} />;
    case 'water-works': return <WaterWorks {...object} />;
    case 'electrolyser': return <Electrolyser {...object} />;
    case 'cloud': return <Cloud {...object} />;
    case 'air-separation': return <AirSeparation {...object} />;
    case 'dac': return <Dac {...object} />;
    case 'residue-bin': return <ResidueBin {...object} />;
    case 'ccu': return <Ccu {...object} />;
    case 'train': return <Train {...object} />;
    case 'house': return <House {...object} />;
    case 'mobility': return <Mobility {...object} />;
    case 'works': return <Works {...object} />;
    case 'farm': return <Farm {...object} />;
    case 'mine': return <Mine {...object} />;
    case 'aviation-shipping':
      return (
        <g>
          <Aircraft x={object.x + (object.aircraftOffset?.[0] ?? 1)} y={object.y + (object.aircraftOffset?.[1] ?? -9)} z={object.aircraftZ || 10} />
          <Ship x={object.x - 2} y={object.y} />
        </g>
      );
    case 'no-fossil': return <NoFossil {...object} />;
    default: return null;
  }
}

/** Short ownership leaders pass underneath process lines, never forming joins. */
function labelLeaderPath(node, origin) {
  const { from, to } = node.label.leader;
  const target = pt(node.object.x + to[0], node.object.y + to[1], to[2]);
  const start = [origin[0] + from[0], origin[1] + from[1]];
  const direction = [target[0] - start[0], target[1] - start[1]];
  const length = Math.hypot(...direction);
  const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
  const cuts = [];
  PTX_CONNECTIONS.forEach(connection => {
    const points = connection.points.map(p => pt(...p));
    points.slice(1).forEach((b, i) => {
      const a = points[i], segment = [b[0] - a[0], b[1] - a[1]];
      const denominator = cross(direction, segment);
      if (Math.abs(denominator) < .001) return;
      const delta = [a[0] - start[0], a[1] - start[1]];
      const t = cross(delta, segment) / denominator, u = cross(delta, direction) / denominator;
      if (t > 0 && t < 1 && u >= 0 && u <= 1) cuts.push([Math.max(0, t - 4 / length), Math.min(1, t + 4 / length)]);
    });
  });
  let cursor = 0;
  const runs = [];
  for (const [a, b] of cuts.sort((a, b) => a[0] - b[0])) {
    if (a > cursor) runs.push([cursor, a]);
    cursor = Math.max(cursor, b);
  }
  if (cursor < 1) runs.push([cursor, 1]);
  const at = t => `${(start[0] + direction[0] * t - origin[0]).toFixed(2)} ${(start[1] + direction[1] * t - origin[1]).toFixed(2)}`;
  return runs.map(([a, b]) => `M${at(a)}L${at(b)}`).join('');
}

function NodeLabel({ node }) {
  const { label } = node;
  const [screenX, screenY] = pt(label.x, label.y, label.z ?? GROUND);
  const rotation = label.rot ?? ANGLE_Y;
  const lines = Array.isArray(label.lines) ? label.lines : [label.lines];
  const warning = node.zone === 'defossilisation' ? styles.labelWarning : '';
  const origin = [screenX + (label.dx || 0), screenY + (label.dy || 0)];

  return (
    <g transform={`translate(${screenX + (label.dx || 0)} ${screenY + (label.dy || 0)}) rotate(${rotation})`}>
      {label.leader && <path className={styles.labelLeader} d={labelLeaderPath(node, origin)} />}
      <text className={`${styles.nodeLabel} ${warning}`} textAnchor={label.anchor || 'start'}>
        {lines.map((line, index) => (
          <tspan key={line} x="0" dy={index ? '1.18em' : 0}>{line}</tspan>
        ))}
      </text>
    </g>
  );
}

function interactionPoint(node) {
  const object = node.object;
  const centerByKind = {
    sun: [object.x, object.y, 0],
    turbine: [object.x, object.y, GROUND + 8],
    solar: [object.x + 2.7, object.y + 1.7, GROUND + 1.3],
    hydro: [object.x, object.y, GROUND + 3],
    geothermal: [object.x, object.y, GROUND + 1.5],
    'process-node': [object.x, object.y, GROUND + 3],
    battery: [object.x + 1.8, object.y + 1.5, GROUND + 3],
    droplet: [object.x, object.y, 0],
    'water-works': [object.x + 3.4, object.y + 1.6, GROUND + 2.2],
    electrolyser: [object.x + 2.4, object.y + 2.2, GROUND + 4],
    cloud: [object.x, object.y, 0],
    'air-separation': [object.x + 2.4, object.y + 1.8, GROUND + 3.6],
    dac: [object.x + 2.1, object.y + 1.5, GROUND + 2.2],
    'residue-bin': [object.x + 1.3, object.y + 1.1, GROUND + 1.2],
    ccu: [object.x + 3.3, object.y + 1.4, GROUND + 2],
    train: [object.x + 2.2, object.y + 1.5, GROUND + 4.2],
    house: [object.x + 1.6, object.y + 1.6, GROUND + 2.8],
    mobility: [object.x + 2.8, object.y + 1.5, GROUND + 1.4],
    works: [object.x + (object.width || 4.4) / 2, object.y + 1.5, GROUND + 3.2],
    farm: [object.x + 2.2, object.y + 1.4, GROUND + 2.2],
    mine: [object.x + 3.2, object.y + 1.8, GROUND + 1],
    'aviation-shipping': [object.x + 1.8, object.y + 1.2, GROUND + 2],
    'no-fossil': [object.x, object.y, GROUND + 1],
  };
  const [x, y] = pt(...(centerByKind[object.kind] || [object.x, object.y, GROUND + 2]));
  return [x + (node.hit?.dx || 0), y + (node.hit?.dy || 0)];
}

function InteractionNode({
  node,
  active,
  locked,
  interactive,
  detailsId,
  onNodeRef,
  onEnter,
  onLeave,
  onFocus,
  onBlur,
  onToggle,
  onDismiss,
}) {
  const [x, y] = interactionPoint(node);
  const radius = node.hit?.radius
    || (node.object.kind === 'turbine' || node.object.kind === 'aviation-shipping' ? 50 : 42);

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      onToggle(node.id, event.currentTarget);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onDismiss();
    }
  };

  return (
    <g
      ref={(element) => onNodeRef(node.id, element)}
      className={`${styles.interactionNode} ${active ? styles.interactionNodeActive : ''}`}
      data-ptx-node-control={node.id}
      role="button"
      tabIndex={interactive ? 0 : -1}
      aria-label={node.title}
      aria-describedby={detailsId}
      aria-pressed={locked}
      aria-disabled={!interactive}
      onPointerEnter={(event) => onEnter(node.id, event)}
      onPointerLeave={() => onLeave(node.id)}
      onFocus={() => onFocus(node.id)}
      onBlur={() => onBlur(node.id)}
      onClick={(event) => onToggle(node.id, event.currentTarget)}
      onKeyDown={handleKeyDown}
    >
      <circle className={styles.hitTarget} cx={x} cy={y} r={radius} />
      <circle className={styles.focusRing} cx={x} cy={y} r={radius - 3} />
    </g>
  );
}

function ZoneLabel({ zone }) {
  if (zone.hideLabel) return null;
  const [x, y, z = GROUND + 0.05] = zone.labelAt;
  const [screenX, screenY] = pt(x, y, z);
  return (
    <text
      className={`${styles.zoneLabel} ${styles[`zoneLabel${zone.className[0].toUpperCase()}${zone.className.slice(1)}`] || ''}`}
      textAnchor="middle"
      transform={`translate(${screenX} ${screenY}) rotate(${ANGLE_Y})`}
    >
      {zone.label}
    </text>
  );
}

function FlowRoute({ connection, markerId, onDrawComplete }) {
  const points = connection.points.map(([x, y, z = GROUND]) => [x, y, z]);
  const path = route(points);
  const weightClass = styles[`flow${connection.style[0].toUpperCase()}${connection.style.slice(1)}`];
  const patternClass = styles[`flow${connection.pattern[0].toUpperCase()}${connection.pattern.slice(1)}`];
  const routeDelay = entranceDelay(connection.phase, connection.delay, 0.08);
  const arrowKey = connection.points.at(-1).map(value => value.toFixed(4)).join(',');
  const ownsArrow = connection.arrow && ARROW_OWNERS.get(arrowKey) === connection.id;
  const arrowVariant = connection.to === 'aviation-shipping'
    ? '-ship'
    : CENTRAL_ARROW_TARGETS.has(connection.to)
      ? BADGE_IDS.has(connection.to) ? '-central-badge' : '-central'
      : BADGE_IDS.has(connection.to) ? '-badge' : '';
  return (
    <g
      className={styles.routeGroup}
      mask={CROSSINGS.gaps.get(connection.id).length ? `url(#${markerId}-${connection.id})` : undefined}
      data-route-id={connection.id}
      data-from={connection.from}
      data-to={connection.to}
      style={{
        '--route-delay': routeDelay,
        '--flow-duration': `${3.1 + (connection.delay % 0.55)}s`,
        '--flow-start': `${6.52 + (connection.delay % 0.42)}s`,
      }}
    >
      <path
        className={`${styles.flow} ${weightClass} ${patternClass} ${styles.routeTrack}`}
        d={path}
        markerEnd={ownsArrow ? `url(#${markerId}${arrowVariant})` : undefined}
      />
      <path
        className={`${styles.flow} ${weightClass} ${styles.routeDraw}`}
        d={path}
        data-route-draw
        onAnimationEnd={onDrawComplete}
      />
      {connection.pulse && (
        <path
          className={`${styles.flow} ${styles.flowPulse}`}
          d={path}
          pathLength="1"
        />
      )}
    </g>
  );
}

const platform = box(0, 0, 0, PLATFORM.width, PLATFORM.depth, PLATFORM.height);

export default function PtxScene({
  titleId = 'ptx-ecosystem-title',
  descriptionId = 'ptx-ecosystem-description',
  markerId = 'ptx-flow-arrow',
  shadowId = 'ptx-platform-shadow',
  detailsIdPrefix = 'ptx-node-details',
  activeId = null,
  lockedId = null,
  interactive = false,
  onNodeRef = NOOP,
  onNodeEnter = NOOP,
  onNodeLeave = NOOP,
  onNodeFocus = NOOP,
  onNodeBlur = NOOP,
  onNodeToggle = NOOP,
  onDismiss = NOOP,
  onIntroComplete = NOOP,
}) {
  const paintedNodes = [...PTX_NODES].sort((a, b) => (
    (a.object.x + a.object.y) - (b.object.x + b.object.y)
  ));
  const relatedNodeIds = new Set(activeId ? [activeId] : []);

  if (activeId) {
    PTX_CONNECTIONS.forEach((connection) => {
      if (connection.from === activeId || connection.to === activeId) {
        relatedNodeIds.add(connection.from);
        relatedNodeIds.add(connection.to);
      }
    });
  }

  const nodeStateClass = (nodeId) => {
    if (!activeId) return '';
    if (nodeId === activeId) return styles.nodeArtworkActive;
    if (relatedNodeIds.has(nodeId)) return styles.nodeArtworkRelated;
    return styles.nodeArtworkMuted;
  };

  return (
    <svg
      className={styles.svg}
      viewBox="0 0 1900 1266.67"
      preserveAspectRatio="xMidYMid meet"
      role="group"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <title id={titleId}>Power-to-X ecosystem</title>
      <desc id={descriptionId}>Renewable energy, water, air and circular carbon move through conversion and synthesis processes to supply industry, transport and food systems without fossil fuels or fossil carbon.</desc>
      <defs>
        <filter id={shadowId} x="-20%" y="-60%" width="140%" height="240%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <marker id={markerId} viewBox="0 0 8 8" refX="9.5" refY="4" markerWidth="6" markerHeight="6" orient="auto" markerUnits="strokeWidth">
          <path className={styles.arrowHead} d="M0 0 L8 4 L0 8 Z" />
        </marker>
        <marker id={`${markerId}-badge`} viewBox="0 0 8 8" refX="10" refY="4" markerWidth="5" markerHeight="5" orient="auto" markerUnits="strokeWidth">
          <path className={styles.arrowHead} d="M0 0 L8 4 L0 8 Z" />
        </marker>
        <marker id={`${markerId}-central`} viewBox="0 0 8 8" refX="9.5" refY="4" markerWidth="5" markerHeight="5" orient="auto" markerUnits="strokeWidth">
          <path className={styles.arrowHead} d="M0 0 L8 4 L0 8 Z" />
        </marker>
        <marker id={`${markerId}-central-badge`} viewBox="0 0 8 8" refX="10.5" refY="4" markerWidth="4.2" markerHeight="4.2" orient="auto" markerUnits="strokeWidth">
          <path className={styles.arrowHead} d="M0 0 L8 4 L0 8 Z" />
        </marker>
        <marker id={`${markerId}-ship`} viewBox="0 0 8 8" refX="13.5" refY="4" markerWidth="5" markerHeight="5" orient="auto" markerUnits="strokeWidth">
          <path className={styles.arrowHead} d="M0 0 L8 4 L0 8 Z" />
        </marker>
        {[...CROSSINGS.gaps].filter(([, points]) => points.length).map(([id, points]) => (
          <mask key={id} id={`${markerId}-${id}`} maskUnits="userSpaceOnUse" x="-1800" y="-500" width="4200" height="2800">
            <rect x="-1800" y="-500" width="4200" height="2800" fill="white" />
            {points.map(([cx, cy], index) => <circle key={index} cx={cx} cy={cy} r="7" fill="black" />)}
          </mask>
        ))}
      </defs>

      <ellipse className={styles.platformShadow} cx="970" cy="1045" rx="700" ry="37" filter={`url(#${shadowId})`} />

      <g className={styles.sceneRoot} transform="translate(790 170) scale(.85)">
        <g className={styles.platformReveal}>
          <g className={styles.platform}>
            <path className={styles.slabRight} d={platform.right} />
            <path className={styles.slabLeft} d={platform.left} />
            <path className={styles.slabTop} d={platform.top} />
          </g>

          <g className={styles.zones}>
            {PTX_ZONES.map((zone) => (
              <path
                key={zone.id}
                className={`${styles.zone} ${styles[zone.className]}`}
                d={plane(...zone.plane, GROUND + 0.02)}
              />
            ))}
          </g>
        </g>

        <g id="flow-connections" className={styles.routes} aria-hidden="true">
          {PTX_CONNECTIONS.map((connection) => {
            const routeIsActive = activeId && (connection.from === activeId || connection.to === activeId);
            const routeState = !activeId
              ? ''
              : routeIsActive ? styles.routeGroupActive : styles.routeGroupMuted;
            return (
              <g className={routeState} key={connection.id}>
                <FlowRoute
                  connection={connection}
                  markerId={markerId}
                  onDrawComplete={connection.id === 'chemicals-no-fossil-carbon' ? onIntroComplete : undefined}
                />
              </g>
            );
          })}
          {CROSSINGS.junctions.map(([cx, cy], index) => <circle key={index} className={styles.junction} cx={cx} cy={cy} r="3.6" />)}
        </g>

        <g className={styles.objects} aria-hidden="true">
          {paintedNodes.map((node) => (
            <g
              className={styles.visualNode}
              data-node-id={node.id}
              key={node.id}
              style={{ '--reveal-delay': entranceDelay(node.phase, node.delay) }}
            >
              <g className={`${styles.nodeArtwork} ${nodeStateClass(node.id)}`}>
                {!['sun', 'droplet', 'cloud', 'no-fossil', 'residue-bin', 'process-node', 'turbine'].includes(node.object.kind) && (
                  <ellipse className={styles.contactShadow} cx={pt(node.object.x + 2, node.object.y + 1.5, GROUND)[0]} cy={pt(node.object.x + 2, node.object.y + 1.5, GROUND)[1]} rx="43" ry="16" />
                )}
                <NodeVisual node={node} />
              </g>
            </g>
          ))}
        </g>

        <g className={styles.zoneLabels} aria-hidden="true">
          {PTX_ZONES.map((zone) => <ZoneLabel key={zone.id} zone={zone} />)}
        </g>

        <g className={styles.labels} aria-hidden="true">
          {PTX_NODES.map((node) => (
            <g
              className={styles.labelNode}
              data-node-id={node.id}
              key={node.id}
              style={{ '--reveal-delay': entranceDelay(node.phase, node.delay, 0.12) }}
            >
              <g className={`${styles.labelArtwork} ${nodeStateClass(node.id)}`}>
                <NodeLabel node={node} />
              </g>
            </g>
          ))}
        </g>

      </g>

      <g transform="translate(170 1160)" aria-hidden="true">
        <g className={styles.carbonNote} style={{ '--reveal-delay': '2.35s' }}>
          <rect className={styles.carbonNotePlate} x="-16" y="-30" width="440" height="72" rx="5" />
          <text className={styles.carbonNoteTitle}>Renewable carbon sources</text>
          <text className={styles.carbonNoteText} y="27">DAC · biogenic residues · industrial CCU</text>
        </g>
      </g>

      <g
        id="interaction-layer"
        className={styles.interactionLayer}
        transform="translate(790 170) scale(.85)"
        role="group"
        aria-label="Power-to-X process nodes"
      >
        {PTX_NODES.map((node) => (
          <InteractionNode
            key={node.id}
            node={node}
            active={activeId === node.id}
            locked={lockedId === node.id}
            interactive={interactive}
            detailsId={`${detailsIdPrefix}-${node.id}`}
            onNodeRef={onNodeRef}
            onEnter={onNodeEnter}
            onLeave={onNodeLeave}
            onFocus={onNodeFocus}
            onBlur={onNodeBlur}
            onToggle={onNodeToggle}
            onDismiss={onDismiss}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Content and layout data for the homepage Power-to-X ecosystem.
 *
 * Coordinates use the same 30 degree isometric world as `lib/iso.js`. Keeping
 * copy, object placement, phase order and (later) route topology here means the
 * SVG and its accessible description cannot quietly drift apart.
 */

export const PTX_ZONES = [
  { id: 'decarbonisation', label: 'Decarbonisation', className: 'decarbonisation', plane: [1.5, 1.5, 94.8, 57], labelAt: [4, 13] },
  { id: 'conversion', label: 'Conversion', hideLabel: true, className: 'conversion', plane: [18, 14, 21, 42], labelAt: [20, 40] },
  { id: 'applications', label: 'Applications', className: 'applications', plane: [21, 1.5, 75.2, 11.5], labelAt: [65, 0, 14] },
  { id: 'synthesis', label: 'Power-to-X synthesis', hideLabel: true, className: 'synthesis', plane: [40, 14, 37, 39], labelAt: [64, 51] },
  { id: 'defossilisation', label: 'Defossilisation', className: 'defossilisation', plane: [78, 14, 18, 44.5], labelAt: [88, 47] },
];

/**
 * @typedef {Object} PtxNode
 * @property {string} id
 * @property {string} title
 * @property {string} zone
 * @property {number} phase
 * @property {number} delay
 * @property {{kind:string,x:number,y:number,[key:string]:unknown}} object
 * @property {{in:number[],out:number[]}} ports Local input/output attachment coordinates
 * @property {{dx?:number,dy?:number,radius?:number}=} hit
 * @property {{x:number,y:number,dx?:number,dy?:number,rot?:number,anchor?:string,lines:string[]}} label
 * @property {string} description
 * @property {string[]} inputs
 * @property {string[]} outputs
 * @property {number} tabOrder
 */

/** @type {PtxNode[]} */
const PTX_NODE_DEFINITIONS = [
  {
    id: 'sun', title: 'Sun', zone: 'decarbonisation', phase: 2, delay: 0,
    object: { kind: 'sun', x: 2, y: 61 }, ports: { in: [1.75,-1.75,0], out: [-1.2,-1.2,1.8] },
    label: { x: 2, y: 61, rot: 0, anchor: 'middle', dy: 112.98, dx: 0.43, lines: ['Sun'] },
    description: 'Solar energy supports renewable electricity generation.', inputs: [], outputs: ['renewable-electricity'], tabOrder: 1,
  },
  {
    id: 'wind', title: 'Wind', zone: 'decarbonisation', phase: 2, delay: 0.12,
    object: { kind: 'turbine', x: 2, y: 24 }, ports: { in: [0,0.38,1.8], out: [0,0.38,1.8] },
    label: { x: 2, y: 24, rot: 0, anchor: 'middle', dy: 52.46, dx: 1.32, lines: ['Wind'] },
    description: 'Wind generation supplies renewable electricity.', inputs: [], outputs: ['renewable-electricity'], tabOrder: 2,
  },
  {
    id: 'solar', title: 'Solar', zone: 'decarbonisation', phase: 2, delay: 0.24,
    object: { kind: 'solar', x: 3, y: 34 }, ports: { in: [2,0,3.1], out: [2,0,3.1] },
    hit: { dy: -24 },
    label: { x: 3, y: 34, rot: 0, anchor: 'middle', dy: -59.32257, dx: -48.75744, leader: { from: [0,8], to: [0,3.4,3.1] }, lines: ['Solar'] },
    description: 'Photovoltaic generation supplies renewable electricity.', inputs: [], outputs: ['renewable-electricity'], tabOrder: 3,
  },
  {
    id: 'hydro', title: 'Hydro', zone: 'decarbonisation', phase: 2, delay: 0.36,
    object: { kind: 'hydro', x: 9, y: 42 }, ports: { in: [0.6,0.4,1.8], out: [0.6,0.4,1.8] },
    hit: { dy: 24 },
    label: { x: 9, y: 42, rot: 0, anchor: 'middle', dy: 40.58, dx: -104.36, leader: { from: [44,-10], to: [-1.4,3,1.85] }, lines: ['Hydro'] },
    description: 'Hydropower supplies renewable electricity.', inputs: [], outputs: ['renewable-electricity'], tabOrder: 4,
  },
  {
    id: 'geothermal', title: 'Geothermal', zone: 'decarbonisation', phase: 2, delay: 0.48,
    object: { kind: 'geothermal', x: 16, y: 48 }, ports: { in: [0,1.14,1.8], out: [0,1.14,1.8] },
    label: { x: 16, y: 48, rot: 0, anchor: 'middle', dy: 75.48, dx: -44.71, lines: ['Geothermal'] },
    description: 'Geothermal energy contributes dependable renewable power.', inputs: [], outputs: ['renewable-electricity'], tabOrder: 5,
  },
  {
    id: 'renewable-electricity', title: 'Renewable electricity', zone: 'decarbonisation', phase: 3, delay: 0,
    object: { kind: 'process-node', x: 10, y: 23, badge: 'bolt' }, ports: { in: [0,3.25,1.8], out: [-3.25,0,1.8] },
    label: { x: 10, y: 23, rot: 0, anchor: 'middle', dy: 75.45, dx: -67.6, lines: ['Renewable', 'electricity'] },
    description: 'A shared renewable power bus feeds conversion and synthesis processes.', inputs: ['sun', 'wind', 'solar', 'hydro', 'geothermal'], outputs: ['electrolysis', 'water-processing', 'air-separation', 'backup-power'], tabOrder: 6,
  },
  {
    id: 'backup-power', title: 'Backup power', zone: 'decarbonisation', phase: 3, delay: 0.1,
    object: { kind: 'battery', x: 13, y: 8 }, ports: { in: [0.8,3,1.8], out: [0,3,1.8] },
    label: { x: 13, y: 8, rot: 0, anchor: 'middle', dy: 30.87, dx: -100.96, lines: ['Backup', 'power'] },
    description: 'Flexible backup capacity stabilises the renewable power system.', inputs: ['renewable-electricity'], outputs: ['applications'], tabOrder: 7,
  },
  {
    id: 'water', title: 'Water', zone: 'decarbonisation', phase: 2, delay: 0.6,
    object: { kind: 'droplet', x: 14, y: 65 }, ports: { in: [0.8,-0.8,0], out: [0,0,2.8] },
    label: { x: 14, y: 65, rot: 0, anchor: 'middle', dy: 85.98, dx: 0.43, lines: ['Water'] },
    description: 'Water is treated before it enters electrolysis.', inputs: [], outputs: ['water-processing'], tabOrder: 8,
  },
  {
    id: 'water-processing', title: 'Water processing', zone: 'decarbonisation', phase: 3, delay: 0.18,
    object: { kind: 'water-works', x: 18, y: 43 }, ports: { in: [0,2.6,2.8], out: [8.05,2.1,1.8] },
    label: { x: 18, y: 43, rot: 0, anchor: 'middle', dy: 115.17, dx: 9, lines: ['Water', 'processing'] },
    description: 'Treatment brings water to the quality required by the electrolyser.', inputs: ['water', 'renewable-electricity'], outputs: ['processed-water'], tabOrder: 9,
  },
  {
    id: 'processed-water', title: 'Processed water', zone: 'decarbonisation', phase: 3, delay: 0.26,
    object: { kind: 'process-node', x: 23, y: 30, badge: 'H₂O' }, ports: { in: [0,3.25,1.8], out: [-3.25,0,1.8] },
    label: { x: 23, y: 30, rot: 0, anchor: 'middle', dy: 0.94, dx: 141.96, lines: ['Processed', 'water'] },
    description: 'Purified H₂O is supplied to electrolysis.', inputs: ['water-processing'], outputs: ['electrolysis'], tabOrder: 10,
  },
  {
    id: 'electrolysis', title: 'Electrolysis', zone: 'decarbonisation', phase: 3, delay: 0.34,
    object: { kind: 'electrolyser', x: 20, y: 15 }, ports: { in: [0.8,6,1.8], out: [4.8,5.5,1.8] },
    label: { x: 20, y: 15, rot: 0, anchor: 'middle', dy: 32.57, dx: 124.02, lines: ['Electrolysis'] },
    description: 'Electrolysis uses renewable electricity to split water into hydrogen and oxygen.', inputs: ['renewable-electricity', 'processed-water'], outputs: ['hydrogen'], tabOrder: 10,
  },
  {
    id: 'hydrogen', title: 'Hydrogen', zone: 'decarbonisation', phase: 3, delay: 0.46,
    object: { kind: 'process-node', x: 33, y: 16, badge: 'H₂' }, ports: { in: [0,3.25,1.8], out: [-3.25,0,1.8] },
    label: { x: 33, y: 16, rot: 0, anchor: 'middle', dy: 75.45, dx: -36.86, lines: ['Hydrogen'] },
    description: 'Renewable hydrogen is both a product and a feedstock for downstream synthesis.', inputs: ['electrolysis'], outputs: ['ammonia-synthesis', 'ptx-synthesis'], tabOrder: 11,
  },
  {
    id: 'ambient-air', title: 'Ambient air', zone: 'decarbonisation', phase: 2, delay: 0.72,
    object: { kind: 'cloud', x: 32, y: 69 }, ports: { in: [1,-1,0], out: [1,-1,0] },
    label: { x: 32, y: 69, rot: 0, anchor: 'middle', dy: 87.98, dx: 2.94, lines: ['Ambient air'] },
    description: 'Ambient air supplies nitrogen and a route to captured carbon.', inputs: [], outputs: ['air-separation', 'carbon-capture'], tabOrder: 12,
  },
  {
    id: 'air-separation', title: 'Air separation', zone: 'decarbonisation', phase: 3, delay: 0.4,
    object: { kind: 'air-separation', x: 30, y: 43 }, ports: { in: [0.8,4.9,1.8], out: [4.8,4.4,1.8] },
    label: { x: 30, y: 43, rot: 0, anchor: 'middle', dy: 113.73, dx: -119.07, lines: ['Air separation'] },
    description: 'Air separation recovers nitrogen for ammonia synthesis.', inputs: ['ambient-air', 'renewable-electricity'], outputs: ['nitrogen'], tabOrder: 13,
  },
  {
    id: 'nitrogen', title: 'Nitrogen', zone: 'decarbonisation', phase: 3, delay: 0.56,
    object: { kind: 'process-node', x: 34, y: 32, badge: 'N₂' }, ports: { in: [0,3.25,1.8], out: [-3.25,0,1.8] },
    label: { x: 34, y: 32, rot: 0, anchor: 'middle', dy: 75.45, dx: -66.67, lines: ['Nitrogen'] },
    description: 'Separated nitrogen combines with hydrogen to produce ammonia.', inputs: ['air-separation'], outputs: ['ammonia-synthesis'], tabOrder: 14,
  },
  {
    id: 'carbon-capture', title: 'Direct air capture', zone: 'decarbonisation', phase: 3, delay: 0.7,
    object: { kind: 'dac', x: 40, y: 52 }, ports: { in: [0.8,3,1.8], out: [4.2,2.5,1.8] },
    label: { x: 40, y: 52, rot: 0, anchor: 'middle', dy: 94.98, dx: 7.31, lines: ['Direct air', 'capture'] },
    description: 'Direct air capture recovers carbon dioxide from ambient air.', inputs: ['ambient-air', 'renewable-electricity'], outputs: ['renewable-carbon'], tabOrder: 15,
  },
  {
    id: 'biogenic-residues', title: 'Biogenic residues', zone: 'decarbonisation', phase: 2, delay: 0.84,
    object: { kind: 'residue-bin', x: 58.9, y: 64 }, ports: { in: [2.6,1,0], out: [2.6,0,1.8] },
    label: { x: 58.9, y: 64, rot: 0, anchor: 'middle', dy: 30, dx: -130, lines: ['Biogenic', 'residues'] },
    description: 'Biogenic residues provide a renewable source of carbon.', inputs: [], outputs: ['industrial-carbon-capture'], tabOrder: 16,
  },
  {
    id: 'industrial-carbon-capture', title: 'Carbon capture and use', zone: 'decarbonisation', phase: 3, delay: 0.82,
    object: { kind: 'ccu', x: 49, y: 52 }, ports: { in: [0.8,2.6,1.8], out: [7.4,2.1,1.8] },
    label: { x: 49, y: 52, rot: 0, anchor: 'middle', dy: 111.59, dx: -36.33, lines: ['Carbon capture', '& use'] },
    description: 'Captured industrial and biogenic carbon is returned to productive use.', inputs: ['biogenic-residues'], outputs: ['renewable-carbon'], tabOrder: 17,
  },
  {
    id: 'renewable-carbon', title: 'Renewable carbon', zone: 'synthesis', phase: 3, delay: 0.96,
    object: { kind: 'process-node', x: 49, y: 42, badge: 'C' }, ports: { in: [0,3.25,1.8], out: [-3.25,0,1.8] },
    label: { x: 49, y: 42, rot: 0, anchor: 'middle', dy: -95.92, dx: -0.54, lines: ['Renewable', 'carbon'] },
    description: 'Renewable carbon closes the feedstock loop for synthetic hydrocarbons.', inputs: ['carbon-capture', 'industrial-carbon-capture'], outputs: ['ptx-synthesis'], tabOrder: 18,
  },
  {
    id: 'ammonia-synthesis', title: 'Ammonia synthesis', zone: 'synthesis', phase: 4, delay: 0,
    object: { kind: 'train', x: 45, y: 24, columns: 3 }, ports: { in: [0.8,4.7,1.8], out: [4.15,0,1.8] },
    label: { x: 45, y: 24, rot: 0, anchor: 'middle', dy: 83.88, dx: 129.06, leader: { from: [-61,-15], to: [4.15,0,1.8] }, lines: ['Ammonia', 'synthesis'] },
    description: 'Hydrogen and nitrogen are combined into renewable ammonia.', inputs: ['hydrogen', 'nitrogen'], outputs: ['ammonia'], tabOrder: 19,
  },
  {
    id: 'ammonia', title: 'Ammonia', zone: 'synthesis', phase: 4, delay: 0.2,
    object: { kind: 'process-node', x: 54, y: 16, badge: 'NH₃' }, ports: { in: [0,3.25,1.8], out: [-3.25,0,1.8] },
    label: { x: 54, y: 16, rot: 0, anchor: 'middle', dy: 78.7655, dx: 37.6137, lines: ['Ammonia'] },
    description: 'Renewable ammonia supports fertiliser, farming and marine fuel applications.', inputs: ['ammonia-synthesis'], outputs: ['fertiliser', 'farming', 'aviation-shipping'], tabOrder: 20,
  },
  {
    id: 'ptx-synthesis', title: 'Power-to-X synthesis', zone: 'synthesis', phase: 4, delay: 0.38,
    object: { kind: 'train', x: 57, y: 36, columns: 3 }, ports: { in: [0.8,4.7,1.8], out: [4.15,0,1.8] },
    label: { x: 57, y: 36, rot: 0, anchor: 'middle', dy: 75.78, dx: -142.16, lines: ['Integrated', 'synthesis'] },
    description: 'Integrated synthesis converts hydrogen and renewable carbon into usable molecules.', inputs: ['hydrogen', 'renewable-carbon'], outputs: ['synthetic-hydrocarbons'], tabOrder: 21,
  },
  {
    id: 'synthetic-hydrocarbons', title: 'Synthetic hydrocarbons', zone: 'synthesis', phase: 4, delay: 0.56,
    object: { kind: 'process-node', x: 68, y: 28, badge: 'C\u2093H\u1d67' }, ports: { in: [0,3.25,1.8], out: [-3.25,0,1.8] },
    label: { x: 68, y: 28, rot: 0, anchor: 'middle', dy: 75.45, dx: -0.3, lines: ['Synthetic', 'hydrocarbons'] },
    description: 'Synthetic hydrocarbons replace fossil molecules in transport and industry.', inputs: ['ptx-synthesis'], outputs: ['heating-cooling', 'mobility', 'steel', 'mining', 'chemicals', 'aviation-shipping'], tabOrder: 22,
  },
  {
    id: 'heating-cooling', title: 'Heating and cooling', zone: 'applications', phase: 5, delay: 0,
    object: { kind: 'house', x: 23, y: 3 }, ports: { in: [0.8,3.2,1.8], out: [3.2,2.7,1.8] },
    label: { x: 23, y: 3, rot: 0, anchor: 'middle', dy: -101.22, dx: -0.1, lines: ['Heating &', 'cooling'] },
    description: 'Renewable electricity and molecules provide dependable heat and cooling.', inputs: ['renewable-electricity', 'hydrogen', 'synthetic-hydrocarbons'], outputs: ['no-fossil-fuels'], tabOrder: 23,
  },
  {
    id: 'mobility', title: 'E-mobility', zone: 'applications', phase: 5, delay: 0.16,
    object: { kind: 'mobility', x: 32, y: 3 }, ports: { in: [0.8,4.2,1.8], out: [5.6,3.7,1.8] },
    label: { x: 32, y: 3, rot: 0, anchor: 'middle', dy: -53.08, dx: 14.33, lines: ['E-mobility'] },
    description: 'Renewable power and fuels support low-carbon mobility.', inputs: ['renewable-electricity', 'hydrogen', 'synthetic-hydrocarbons'], outputs: ['no-fossil-fuels'], tabOrder: 24,
  },
  {
    id: 'steel', title: 'Steel industry', zone: 'applications', phase: 5, delay: 0.32,
    object: { kind: 'works', x: 41, y: 3, stacks: 3 }, ports: { in: [0.8,3,1.8], out: [4.4,2.5,1.8] },
    label: { x: 41, y: 3, rot: 0, anchor: 'middle', dy: -106.18, dx: 53.5, lines: ['Steel industry'] },
    description: 'Hydrogen and renewable energy displace fossil inputs in steelmaking.', inputs: ['hydrogen', 'synthetic-hydrocarbons'], outputs: ['no-fossil-fuels', 'no-fossil-carbon'], tabOrder: 25,
  },
  {
    id: 'fertiliser', title: 'Fertiliser industry', zone: 'applications', phase: 5, delay: 0.48,
    object: { kind: 'works', x: 50, y: 3, stacks: 1, silos: 2, width: 3.4 }, ports: { in: [0.8,3,1.8], out: [3.4,2.5,1.8] },
    label: { x: 50, y: 3, rot: 0, anchor: 'middle', dy: -104.32, dx: 20.76, lines: ['Fertiliser'] },
    description: 'Renewable ammonia enables lower-carbon fertiliser production.', inputs: ['ammonia'], outputs: ['no-fossil-carbon'], tabOrder: 26,
  },
  {
    id: 'farming', title: 'Farming and food', zone: 'applications', phase: 5, delay: 0.64,
    object: { kind: 'farm', x: 59, y: 3 }, ports: { in: [0.8,2.8,1.8], out: [2.8,2.3,1.8] },
    label: { x: 59, y: 3, rot: 0, anchor: 'middle', dy: -76.95, dx: 105.12, lines: ['Farming', '& food'] },
    description: 'Renewable fertiliser and fuels support lower-carbon food systems.', inputs: ['ammonia'], outputs: ['no-fossil-carbon'], tabOrder: 27,
  },
  {
    id: 'mining', title: 'Mining', zone: 'applications', phase: 5, delay: 0.8,
    object: { kind: 'mine', x: 70, y: 4 }, ports: { in: [0.8,3.6,1.8], out: [5,3.1,1.8] },
    label: { x: 70, y: 4, rot: 0, anchor: 'middle', dy: 107.59, dx: -11.22, lines: ['Mining'] },
    description: 'Renewable fuels and electricity decarbonise heavy mining operations.', inputs: ['synthetic-hydrocarbons'], outputs: ['no-fossil-fuels'], tabOrder: 28,
  },
  {
    id: 'chemicals', title: 'Chemical industry, cosmetics and pharma', zone: 'applications', phase: 5, delay: 0.96,
    object: { kind: 'works', x: 79, y: 4, stacks: 2, width: 3.6, chemical: true }, ports: { in: [0.8,3,1.8], out: [3.6,2.5,1.8] },
    label: { x: 79, y: 4, rot: 0, anchor: 'middle', dy: -164, dx: 6.03, lines: ['Chemicals, cosmetics', '& pharma'] },
    description: 'Renewable carbon and hydrogen replace fossil chemical feedstocks.', inputs: ['synthetic-hydrocarbons'], outputs: ['no-fossil-carbon'], tabOrder: 29,
  },
  {
    id: 'aviation-shipping', title: 'Aviation and shipping', zone: 'applications', phase: 5, delay: 1.12,
    object: { kind: 'aviation-shipping', x: 89, y: 7, aircraftOffset: [1,-4], aircraftZ: 7.8 }, ports: { in: [0.8,3,1.8], out: [7,2.5,1.8] },
    label: { x: 89, y: 7, rot: 0, anchor: 'middle', dy: -44.33115, dx: 85.48368, lines: ['Aviation & shipping'] },
    description: 'Synthetic fuels and ammonia provide scalable routes for aviation and shipping.', inputs: ['ammonia', 'synthetic-hydrocarbons'], outputs: ['no-fossil-fuels'], tabOrder: 30,
  },
  {
    id: 'no-fossil-fuels', title: 'No fossil fuels', zone: 'defossilisation', phase: 5, delay: 1.3,
    object: { kind: 'no-fossil', x: 104, y: 29 }, ports: { in: [0,-1.9,0], out: [0,-1.9,0] },
    label: { x: 104, y: 29, rot: 0, anchor: 'middle', dy: 80.44, lines: ['No fossil', 'fuels'] },
    description: 'The system removes dependence on fossil fuels from final energy use.', inputs: ['heating-cooling', 'mobility', 'steel', 'mining', 'aviation-shipping'], outputs: [], tabOrder: 31,
  },
  {
    id: 'no-fossil-carbon', title: 'No fossil carbon', zone: 'defossilisation', phase: 5, delay: 1.46,
    object: { kind: 'no-fossil', x: 88, y: 61 }, ports: { in: [0,-1.9,0], out: [0,-1.9,0] },
    label: { x: 88, y: 61, rot: 0, anchor: 'middle', dy: 80.71, lines: ['No fossil', 'carbon'] },
    description: 'Circular and renewable carbon replaces fossil carbon feedstocks.', inputs: ['steel', 'fertiliser', 'farming', 'chemicals'], outputs: [], tabOrder: 32,
  },
];

/**
 * Hand-authored process routes. Every segment changes only one isometric world
 * axis at a time, which keeps all visible runs at +30°, -30° or vertical after
 * projection. The final point stops at a node edge rather than its centre.
 */
const PTX_CONNECTION_DEFINITIONS = [
  { id: 'sun-power', from: 'sun', to: 'renewable-electricity', via: [[0.8,25,1.8],[4,25,1.8],[4,24,1.8],[10,24,1.8]], style: 'secondary', pattern: 'solid', phase: 3, delay: 0.04, arrow: false },
  { id: 'wind-power', from: 'wind', to: 'renewable-electricity', via: [[2,23.5,1.8],[10,23.5,1.8]], style: 'secondary', pattern: 'solid', phase: 3, delay: 0.1, arrow: true },
  { id: 'solar-power', from: 'solar', to: 'renewable-electricity', via: [[5,33,3.1],[5,33,1.8],[7.5,33,1.8],[7.5,27.5,1.8],[10,27.5,1.8]], style: 'secondary', pattern: 'solid', phase: 3, delay: 0.16, arrow: false },
  { id: 'hydro-power', from: 'hydro', to: 'renewable-electricity', via: [[10.5,42.4,1.8],[10.5,42.5,1.8],[9.5,42.5,1.8],[9.5,33.5,1.8],[8.5,33.5,1.8],[8.5,32.5,1.8],[7.5,32.5,1.8],[7.5,27.5,1.8],[10,27.5,1.8]], style: 'secondary', pattern: 'solid', phase: 3, delay: 0.22, arrow: false },
  { id: 'geothermal-power', from: 'geothermal', to: 'renewable-electricity', via: [[16,50,1.8],[14.5,50,1.8],[14.5,42.5,1.8],[14,42.5,1.8],[14,41,1.8],[15,41,1.8],[15,40,1.8],[16,40,1.8],[16,33,1.8],[18,33,1.8],[18,26,1.8],[10,26,1.8]], style: 'secondary', pattern: 'solid', phase: 3, delay: 0.28, arrow: false },
  { id: 'power-backup', from: 'renewable-electricity', to: 'backup-power', via: [[6,23,1.8],[6,10,1.8],[13,10,1.8],[13,11.5,1.8],[14,11.5,1.8],[14,12,1.8],[13.8,12,1.8]], style: 'secondary', pattern: 'solid', phase: 3, delay: 0.14, arrow: false },
  { id: 'water-treatment', from: 'water', to: 'water-processing', via: [[14,45.6,2.8]], style: 'primary', pattern: 'dotted', phase: 3, delay: 0, arrow: true, pulse: true },
  { id: 'water-to-h2o', from: 'water-processing', to: 'processed-water', via: [[27,45.1,1.8],[27,45,1.8],[22.5,45,1.8],[22.5,34.5,1.8],[23,34.5,1.8]], style: 'primary', pattern: 'dotted', phase: 3, delay: 0.22, arrow: false },
  { id: 'power-electrolysis', from: 'renewable-electricity', to: 'electrolysis', via: [[21,23,1.8],[21,22,1.8],[20.8,22,1.8]], style: 'primary', pattern: 'solid', phase: 3, delay: 0.3, arrow: true, pulse: true },
  { id: 'h2o-electrolysis', from: 'processed-water', to: 'electrolysis', via: [[19,30,1.8],[19,22,1.8],[20.8,22,1.8]], style: 'primary', pattern: 'dotted', phase: 3, delay: 0.42, arrow: true },
  { id: 'electrolysis-hydrogen', from: 'electrolysis', to: 'hydrogen', via: [[26,20.5,1.8],[26,20,1.8],[33,20,1.8]], style: 'primary', pattern: 'dashed', phase: 3, delay: 0.56, arrow: true, pulse: true },
  { id: 'air-separation-feed', from: 'ambient-air', to: 'air-separation', via: [[34,68,0],[34,68,1.8],[34,59.5,1.8],[27.5,59.5,1.8],[27.5,54.5,1.8],[29.5,54.5,1.8],[29.5,52.5,1.8],[31.5,52.5,1.8],[31.5,49,1.8],[31,49,1.8],[31,48.9,1.8],[30.8,48.9,1.8]], style: 'primary', pattern: 'dashed', phase: 3, delay: 0.12, arrow: true },
  { id: 'power-air-separation', from: 'renewable-electricity', to: 'air-separation', via: [[8,23,1.8],[8,31,1.8],[7,31,1.8],[7,32,1.8],[8,32,1.8],[8,33,1.8],[9,33,1.8],[9,34,1.8],[10,34,1.8],[10,36.5,1.8],[31,36.5,1.8],[31,48.9,1.8],[30.8,48.9,1.8]], style: 'secondary', pattern: 'solid', phase: 3, delay: 0.24, arrow: false },
  { id: 'air-to-dac', from: 'ambient-air', to: 'carbon-capture', via: [[34,68,0],[34,68,1.8],[34.5,68,1.8],[34.5,56,1.8],[40.8,56,1.8]], style: 'secondary', pattern: 'dashed', phase: 3, delay: 0.36, arrow: false },
  { id: 'biogenic-to-ccu', from: 'biogenic-residues', to: 'industrial-carbon-capture', via: [[61.5,55,1.8],[49.8,55,1.8]], style: 'secondary', pattern: 'dashed', phase: 3, delay: 0.48, arrow: false },
  { id: 'power-to-dac', from: 'renewable-electricity', to: 'carbon-capture', via: [[4.5,23,1.8],[4.5,24.5,1.8],[3,24.5,1.8],[3,26,1.8],[-1,26,1.8],[-1,39.5,1.8],[4.5,39.5,1.8],[4.5,60,1.8],[41,60,1.8],[41,56,1.8],[40.8,56,1.8]], style: 'secondary', pattern: 'solid', phase: 3, delay: 0.54, arrow: false },
  { id: 'air-separation-nitrogen', from: 'air-separation', to: 'nitrogen', via: [[36,47.4,1.8],[36,47.5,1.8],[32.5,47.5,1.8],[32.5,36.5,1.8],[34,36.5,1.8]], style: 'primary', pattern: 'dashed', phase: 3, delay: 0.66, arrow: true },
  { id: 'dac-renewable-carbon', from: 'carbon-capture', to: 'renewable-carbon', via: [[45,54.5,1.8],[45,46.5,1.8],[49,46.5,1.8]], style: 'secondary', pattern: 'dashed', phase: 3, delay: 0.78, arrow: false },
  { id: 'ccu-renewable-carbon', from: 'industrial-carbon-capture', to: 'renewable-carbon', via: [[57.5,54.1,1.8],[57.5,54,1.8],[49,54,1.8]], style: 'secondary', pattern: 'dashed', phase: 3, delay: 0.9, arrow: true },
  { id: 'hydrogen-ammonia', from: 'hydrogen', to: 'ammonia-synthesis', via: [[42,16,1.8],[42,29.5,1.8],[45.8,29.5,1.8]], style: 'primary', pattern: 'dashed', phase: 4, delay: 0, arrow: true, pulse: true },
  { id: 'nitrogen-ammonia', from: 'nitrogen', to: 'ammonia-synthesis', via: [[30,32,1.8],[30,29.5,1.8],[45.8,29.5,1.8]], style: 'primary', pattern: 'dashed', phase: 4, delay: 0.14, arrow: true },
  { id: 'ammonia-production', from: 'ammonia-synthesis', to: 'ammonia', via: [[50,24,1.8],[50,20.5,1.8],[54,20.5,1.8]], style: 'primary', pattern: 'dashed', phase: 4, delay: 0.28, arrow: true },
  { id: 'hydrogen-ptx', from: 'hydrogen', to: 'ptx-synthesis', via: [[29,16,1.8],[29,14,1.8],[49,14,1.8],[49,23,1.8],[51,23,1.8],[51,38,1.8],[54.5,38,1.8],[54.5,42,1.8],[57.8,42,1.8]], style: 'primary', pattern: 'dashed', phase: 4, delay: 0.38, arrow: true },
  { id: 'carbon-ptx', from: 'renewable-carbon', to: 'ptx-synthesis', via: [[57.8,42,1.8]], style: 'primary', pattern: 'dashed', phase: 4, delay: 0.5, arrow: true, pulse: true },
  { id: 'ptx-hydrocarbons', from: 'ptx-synthesis', to: 'synthetic-hydrocarbons', via: [[62,36,1.8],[62,32.5,1.8],[68,32.5,1.8]], style: 'primary', pattern: 'dashed', phase: 4, delay: 0.64, arrow: true, pulse: true },
  { id: 'backup-heating', from: 'backup-power', to: 'heating-cooling', via: [[12,11,1.8],[12,7,1.8],[24,7,1.8],[24,7.2,1.8],[23.8,7.2,1.8]], style: 'secondary', pattern: 'solid', phase: 5, delay: 0, arrow: false },
  { id: 'power-mobility', from: 'renewable-electricity', to: 'mobility', via: [[6.5,23,1.8],[6.5,2.5,1.8],[19,2.5,1.8],[19,8,1.8],[27,8,1.8],[27,7.5,1.8],[33,7.5,1.8],[33,8.2,1.8],[32.8,8.2,1.8]], style: 'secondary', pattern: 'solid', phase: 5, delay: 0.1, arrow: true },
  { id: 'hydrogen-steel', from: 'hydrogen', to: 'steel', via: [[29,16,1.8],[29,12.5,1.8],[42,12.5,1.8],[42,7,1.8],[41.8,7,1.8]], style: 'secondary', pattern: 'dashed', phase: 5, delay: 0.2, arrow: false },
  { id: 'ammonia-fertiliser', from: 'ammonia', to: 'fertiliser', via: [[50,16,1.8],[50,7,1.8],[50.8,7,1.8]], style: 'primary', pattern: 'dashed', phase: 5, delay: 0.3, arrow: true },
  { id: 'ammonia-farming', from: 'ammonia', to: 'farming', via: [[60,16,1.8],[60,6.8,1.8],[59.8,6.8,1.8]], style: 'secondary', pattern: 'dashed', phase: 5, delay: 0.42, arrow: false },
  { id: 'hydrocarbons-mining', from: 'synthetic-hydrocarbons', to: 'mining', via: [[71,28,1.8],[71,8.6,1.8],[70.8,8.6,1.8]], style: 'secondary', pattern: 'dashed', phase: 5, delay: 0.62, arrow: false },
  { id: 'hydrocarbons-chemicals', from: 'synthetic-hydrocarbons', to: 'chemicals', via: [[64,28,1.8],[64,14.5,1.8],[80,14.5,1.8],[80,8,1.8],[79.8,8,1.8]], style: 'primary', pattern: 'dashed', phase: 5, delay: 0.76, arrow: true },
  { id: 'hydrocarbons-aviation', from: 'synthetic-hydrocarbons', to: 'aviation-shipping', via: [[64,28,1.8],[64,27.5,1.8],[90,27.5,1.8],[90,11,1.8],[89.8,11,1.8]], style: 'primary', pattern: 'dashed', phase: 5, delay: 0.94, arrow: true, pulse: true },
  { id: 'aviation-no-fossil-fuels', from: 'aviation-shipping', to: 'no-fossil-fuels', via: [[94,9.5,1.8],[94,26,1.8],[104,26,1.8],[104,26,0]], style: 'primary', pattern: 'dashed', phase: 5, delay: 1.12, arrow: true },
  { id: 'chemicals-no-fossil-carbon', from: 'chemicals', to: 'no-fossil-carbon', via: [[83.5,6.5,1.8],[83.5,58,1.8],[88,58,1.8],[88,58,0]], style: 'primary', pattern: 'dashed', phase: 5, delay: 1.28, arrow: true },
];

/* Relations are derived from the route graph, so tooltip and keyboard content
 * cannot claim a connection that is not visibly drawn. */
export const PTX_NODES = PTX_NODE_DEFINITIONS.map((node) => ({
  ...node,
  inputs: PTX_CONNECTION_DEFINITIONS.filter((connection) => connection.to === node.id).map((connection) => connection.from),
  outputs: PTX_CONNECTION_DEFINITIONS.filter((connection) => connection.from === node.id).map((connection) => connection.to),
}));

/** Module-local ports move with their equipment in the same isometric world. */
export function ptxPort(node, name) {
  const [x, y, z = 1.8] = node.ports[name];
  return [node.object.x + x, node.object.y + y, z];
}

const NODE_BY_ID = new Map(PTX_NODES.map((node) => [node.id, node]));
export const PTX_BADGE_RADIUS = 3.25;

/** Remove a route's hidden run through its own oval, including any return loop.
 * The final circle intersection becomes an explicit perimeter port. Working in
 * the original world plane preserves the existing isometric route direction. */
function trimBadgeStart(points, node) {
  if (node.object.kind !== 'process-node') return points;
  let exit;
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1], b = points[i];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const x = a[0] - node.object.x, y = a[1] - node.object.y;
    const aa = dx * dx + dy * dy;
    if (!aa) continue;
    const bb = 2 * (x * dx + y * dy);
    const cc = x * x + y * y - PTX_BADGE_RADIUS ** 2;
    const discriminant = bb * bb - 4 * aa * cc;
    if (discriminant < 0) continue;
    const t = (-bb + Math.sqrt(discriminant)) / (2 * aa);
    if (t >= -1e-7 && t <= 1 + 1e-7) {
      exit = { index: i, point: [a[0] + t * dx, a[1] + t * dy, a[2] ?? 1.8] };
    }
  }
  return exit ? [exit.point, ...points.slice(exit.index)] : points;
}

export const PTX_CONNECTIONS = PTX_CONNECTION_DEFINITIONS.map((connection) => {
  const source = NODE_BY_ID.get(connection.from), destination = NODE_BY_ID.get(connection.to);
  let points = [ptxPort(source, 'out'), ...connection.via, ptxPort(destination, 'in')];
  points = trimBadgeStart(points, source);
  points = trimBadgeStart([...points].reverse(), destination).reverse();
  points = points.filter((p, i) => !i || p.some((v, axis) => Math.abs(v - points[i - 1][axis]) > 1e-6));
  const sourcePort = source.object.kind === 'process-node' ? `out-${connection.id}` : 'out';
  const destinationPort = destination.object.kind === 'process-node' ? `in-${connection.id}` : 'in';
  if (sourcePort !== 'out') source.ports[sourcePort] = [points[0][0] - source.object.x, points[0][1] - source.object.y, points[0][2]];
  if (destinationPort !== 'in') destination.ports[destinationPort] = [points.at(-1)[0] - destination.object.x, points.at(-1)[1] - destination.object.y, points.at(-1)[2]];
  return { ...connection, sourcePort, destinationPort, points };
});

export function validatePtxSystem() {
  const nodeIds = new Set();
  const routeIds = new Set();
  const edgeIds = new Set(PTX_CONNECTIONS.map((connection) => `${connection.from}->${connection.to}`));
  const segmentOwners = new Map();

  PTX_NODES.forEach((node) => {
    if (nodeIds.has(node.id)) throw new Error(`Duplicate P2X node id: ${node.id}`);
    nodeIds.add(node.id);
  });

  PTX_CONNECTIONS.forEach((connection) => {
    if (routeIds.has(connection.id)) throw new Error(`Duplicate P2X route id: ${connection.id}`);
    routeIds.add(connection.id);
    if (!nodeIds.has(connection.from) || !nodeIds.has(connection.to)) {
      throw new Error(`Unknown endpoint in P2X route: ${connection.id}`);
    }
    if (!['primary', 'secondary'].includes(connection.style)) {
      throw new Error(`Unknown weight in P2X route: ${connection.id}`);
    }
    if (!['solid', 'dashed', 'dotted'].includes(connection.pattern)) {
      throw new Error(`Unknown pattern in P2X route: ${connection.id}`);
    }
    connection.points.slice(1).forEach((point, index) => {
      const previous = connection.points[index];
      const changedAxes = [0, 1, 2].filter((axis) => (
        Math.abs((point[axis] ?? (axis === 2 ? 1.8 : 0)) - (previous[axis] ?? (axis === 2 ? 1.8 : 0))) > 0.0001
      ));
      if (changedAxes.length !== 1) {
        throw new Error(`Non-isometric segment in P2X route: ${connection.id}`);
      }

      const ends = [previous.join(','), point.join(',')].sort();
      const segmentId = ends.join('::');
      const owner = segmentOwners.get(segmentId);
      if (owner && owner.from !== connection.from && owner.to !== connection.to) {
        throw new Error(`Unrelated P2X routes share a segment: ${owner.id} and ${connection.id}`);
      }
      segmentOwners.set(segmentId, connection);
    });
  });

  PTX_NODES.forEach((node) => {
    node.inputs.forEach((input) => {
      if (!edgeIds.has(`${input}->${node.id}`)) throw new Error(`Missing input route for P2X node: ${node.id}`);
    });
    node.outputs.forEach((output) => {
      if (!edgeIds.has(`${node.id}->${output}`)) throw new Error(`Missing output route for P2X node: ${node.id}`);
    });
  });

  return true;
}

export const SYSTEM_DESCRIPTION = 'An isometric Power-to-X ecosystem links sun, wind, solar, hydro, geothermal, water, ambient air and biogenic residues to renewable electricity, hydrogen, nitrogen and renewable carbon. Integrated synthesis produces ammonia and synthetic hydrocarbons for heating and cooling, e-mobility, steel, fertiliser, farming and food, mining, chemicals, aviation and shipping, reducing fossil fuel and fossil carbon use.';

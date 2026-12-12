export interface StoryBeat {
  id: string;
  range: [number, number];
  eyebrow: string;
  headline: string;
  subcopy: string;
  align: 'left' | 'right' | 'center' | 'bottom-left';
  hasCtas?: boolean;
}

export const STORY_BEATS: StoryBeat[] = [
  {
    id: 'intro',
    range: [0.0, 0.15],
    eyebrow: 'Calibre RW-01 · Sovereign Edition',
    headline: 'TIME, REVEALED.',
    subcopy: 'Where mechanical precision becomes an object of desire.',
    align: 'bottom-left',
  },
  {
    id: 'movement-reveal',
    range: [0.16, 0.39],
    eyebrow: '01 · Architecture',
    headline: 'THE ART WITHIN.',
    subcopy: 'Every component engineered with purpose.',
    align: 'left',
  },
  {
    id: 'mechanical-soul',
    range: [0.41, 0.64],
    eyebrow: '02 · Complications',
    headline: 'PRECISION IN MOTION.',
    subcopy: 'A mechanical world built beneath the surface.',
    align: 'right',
  },
  {
    id: 'exploded-architecture',
    range: [0.66, 0.84],
    eyebrow: '03 · Exploded Calibre',
    headline: 'NOTHING IS INCIDENTAL.',
    subcopy: 'Every component has a role. Every detail has a reason.',
    align: 'bottom-left',
  },
  {
    id: 'reassembly-cta',
    range: [0.86, 1.0],
    eyebrow: 'Royal Watches · Geneva',
    headline: 'TIME, PERFECTED.',
    subcopy: 'Crafted beyond the ordinary.',
    align: 'center',
    hasCtas: true,
  },
];

export interface ExplodedComponent {
  order: number;
  name: string;
  material: string;
  role: string;
}

export const EXPLODED_COMPONENTS: ExplodedComponent[] = [
  {
    order: 1,
    name: 'Sapphire Crystal',
    material: 'Box-domed corundum · Dual anti-reflective coating',
    role: 'Optically pure shield sculpted to frame the openworked calibre without distortion.',
  },
  {
    order: 2,
    name: 'Bezel',
    material: 'Forged obsidian carbon & 18k champagne gold',
    role: 'Torqued with eight spline screws to seal the tonneau architecture against pressure.',
  },
  {
    order: 3,
    name: 'Skeleton Dial',
    material: 'Micro-blasted black PVD titanium',
    role: 'Architectural flange and minute track suspended around the exposed gear train.',
  },
  {
    order: 4,
    name: 'Hands',
    material: 'Diamond-cut 18k champagne gold',
    role: 'Skeletonized lancet geometry balanced to micro-gram tolerances.',
  },
  {
    order: 5,
    name: 'Gear Trains',
    material: 'Hand-beveled gold-plated brass & hardened steel',
    role: 'Transfers torque across 312 hand-finished teeth with near-zero friction loss.',
  },
  {
    order: 6,
    name: 'Mainspring',
    material: 'Twin coaxial Nivaflex barrels',
    role: 'Delivers a stabilized 72-hour power reserve with constant-force torque.',
  },
  {
    order: 7,
    name: 'Balance Wheels',
    material: 'Twin free-sprung Glucydur oscillators',
    role: 'Counters positional gravity errors through synchronized dual-resonance oscillation.',
  },
  {
    order: 8,
    name: 'Escapement',
    material: 'One-minute flying tourbillon cage · Ruby pallets',
    role: 'Regulates impulse delivery at 21,600 vibrations per hour with ruby jewel bearings.',
  },
  {
    order: 9,
    name: 'Rotor',
    material: '22k champagne gold peripheral oscillating weight',
    role: 'Winds both barrels bidirectionally without obscuring the central skeleton bridges.',
  },
  {
    order: 10,
    name: 'Case',
    material: 'Tripartite obsidian titanium & 18k gold middle',
    role: 'Ergonomic curved tonneau chassis engineered for weightless wrist presence.',
  },
  {
    order: 11,
    name: 'Caseback',
    material: 'Exhibition sapphire & engraved gold ring',
    role: 'Unobstructed rear vista into the hand-chamfered bridges and ruby jewel settings.',
  },
  {
    order: 12,
    name: 'Crown',
    material: 'Torque-limiting fluted gold & vulcanized rubber',
    role: 'Clutch-protected winding mechanism preventing overwinding of the twin barrels.',
  },
  {
    order: 13,
    name: 'Leather Strap',
    material: 'Hand-stitched matte alligator & deployant clasp',
    role: 'Integrated seamlessly into the case lugs with an 18k champagne gold folding buckle.',
  },
];

export const SPECIFICATIONS = [
  { label: 'Reference', value: 'RW-01 Sovereign Tourbillon' },
  { label: 'Calibre', value: 'In-House Manual & Peripheral Automatic Skeleton' },
  { label: 'Case Dimensions', value: '42.0 mm × 49.5 mm × 11.8 mm' },
  { label: 'Case Material', value: 'Obsidian Forged Carbon & 18k Champagne Gold' },
  { label: 'Complications', value: 'Tourbillon · Twin Balance Wheels · Power Reserve' },
  { label: 'Jewels', value: '39 Synthetic Ruby Bearings' },
  { label: 'Frequency', value: '3 Hz (21,600 vph)' },
  { label: 'Power Reserve', value: '72 Hours (Twin Coaxial Barrels)' },
  { label: 'Crystal', value: 'Curved Sapphire, Front & Exhibition Back' },
  { label: 'Water Resistance', value: '50 Meters (5 ATM)' },
  { label: 'Edition', value: 'Limited to 12 Pieces Worldwide' },
];

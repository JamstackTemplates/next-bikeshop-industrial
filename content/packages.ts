export type ChecklistGroup =
  | 'safety'
  | 'brakes'
  | 'drivetrain'
  | 'wheels'
  | 'contact-points'
  | 'electrical';

export interface ChecklistItem {
  /** Stable URL-safe identifier referenced by packages[].includes. */
  id: string;
  /** Human-readable inspection or service task. */
  label: string;
  /** System area shown around the Lacing Wheel rim and on the service sheet. */
  group: ChecklistGroup;
}

export interface TuneUpPackage {
  /** Stable URL-safe identifier. */
  id: string;
  /** Package display name. */
  name: string;
  /** Whole-dollar USD price (1–999). Formatted at runtime. */
  priceUsd: number;
  /** Typical workshop turnaround in days (1–14). */
  turnaroundDays: number;
  /** One-sentence description shown on service tags and structured data. */
  summary: string;
  /** Short note on which rider or bike this package suits best. */
  bestFor: string;
  /** Checklist item IDs included in this package. */
  includes: readonly string[];
  /** True when the package is suitable for pedal-assist e-bikes. */
  ebikeReady: boolean;
  /** False keeps the package visible but marks it "Not taking bookings right now". */
  available: boolean;
  /** Exactly one package must be featured (the default selection on the Lacing Wheel). */
  featured: boolean;
}

export const CHECKLIST_GROUP_LABELS: Record<ChecklistGroup, string> = {
  safety: 'Safety',
  brakes: 'Brakes',
  drivetrain: 'Drivetrain',
  wheels: 'Wheels',
  'contact-points': 'Bearings & frame',
  electrical: 'Electrical',
};

export const checklistItems: readonly ChecklistItem[] = [
  { id: 'bolt-torque', label: 'Bolt check to torque spec', group: 'safety' },
  { id: 'tire-pressure', label: 'Tire inspection and pressure set', group: 'safety' },
  { id: 'test-ride', label: 'Workshop test ride', group: 'safety' },
  { id: 'brake-inspect', label: 'Brake pad and rotor inspection', group: 'brakes' },
  { id: 'brake-adjust', label: 'Brake adjustment and centering', group: 'brakes' },
  { id: 'chain-wear', label: 'Chain wear measurement', group: 'drivetrain' },
  { id: 'gear-index', label: 'Gear indexing and limit screws', group: 'drivetrain' },
  { id: 'drivetrain-clean', label: 'Drivetrain degrease and lube', group: 'drivetrain' },
  { id: 'drivetrain-strip', label: 'Full drivetrain strip and ultrasonic clean', group: 'drivetrain' },
  { id: 'cables-replace', label: 'New shift and brake cables (labor)', group: 'drivetrain' },
  { id: 'wheel-true', label: 'Wheel true and spoke tension', group: 'wheels' },
  { id: 'hub-bearings', label: 'Hub bearing check and adjust', group: 'wheels' },
  { id: 'bearing-service', label: 'Headset and bottom bracket service', group: 'contact-points' },
  { id: 'frame-clean', label: 'Frame clean and inspection', group: 'contact-points' },
  { id: 'motor-diagnostics', label: 'Motor diagnostics and error log', group: 'electrical' },
  { id: 'battery-health', label: 'Battery health and connector check', group: 'electrical' },
];

const SAFETY_CHECK_INCLUDES = [
  'bolt-torque',
  'tire-pressure',
  'test-ride',
  'brake-inspect',
  'chain-wear',
] as const;

const SHOP_TUNE_INCLUDES = [
  ...SAFETY_CHECK_INCLUDES,
  'brake-adjust',
  'gear-index',
  'drivetrain-clean',
  'wheel-true',
  'hub-bearings',
] as const;

export const packages: readonly TuneUpPackage[] = [
  {
    id: 'safety-check',
    name: 'Safety Check',
    priceUsd: 49,
    turnaroundDays: 1,
    summary: 'A once-over before a big ride or after a winter in the shed.',
    bestFor: 'Riders in a hurry',
    includes: [...SAFETY_CHECK_INCLUDES],
    ebikeReady: true,
    available: true,
    featured: false,
  },
  {
    id: 'shop-tune',
    name: 'Shop Tune',
    priceUsd: 109,
    turnaroundDays: 2,
    summary: 'Our everyday service: shifting crisp, brakes sharp, wheels straight.',
    bestFor: 'Most bikes, once or twice a year',
    includes: [...SHOP_TUNE_INCLUDES],
    ebikeReady: false,
    available: true,
    featured: true,
  },
  {
    id: 'full-overhaul',
    name: 'Full Overhaul',
    priceUsd: 289,
    turnaroundDays: 4,
    summary: 'Stripped, cleaned and rebuilt, with new cables throughout.',
    bestFor: 'High-mileage and neglected bikes',
    includes: [
      ...SHOP_TUNE_INCLUDES,
      'drivetrain-strip',
      'cables-replace',
      'bearing-service',
      'frame-clean',
    ],
    ebikeReady: false,
    available: true,
    featured: false,
  },
  {
    id: 'ebike-service',
    name: 'E-bike Service',
    priceUsd: 159,
    turnaroundDays: 3,
    summary: 'Everything in the Shop Tune, plus the motor, battery and electrics.',
    bestFor: 'Any pedal-assist bike',
    includes: [
      ...SHOP_TUNE_INCLUDES,
      'motor-diagnostics',
      'battery-health',
    ],
    ebikeReady: true,
    available: true,
    featured: false,
  },
];

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_GROUPS = new Set<ChecklistGroup>(['safety', 'brakes', 'drivetrain', 'wheels', 'contact-points', 'electrical']);

export function validatePackages(
  pkgList: readonly TuneUpPackage[] = packages,
  items: readonly ChecklistItem[] = checklistItems,
): void {
  const itemIds = new Set<string>();
  for (const item of items) {
    if (!item.id || !ID_PATTERN.test(item.id)) {
      throw new Error(`checklistItems[${item.id || 'missing'}].id: must be a URL-safe lowercase slug`);
    }
    if (itemIds.has(item.id)) {
      throw new Error(`checklistItems[${item.id}].id: duplicate checklist item id`);
    }
    if (!item.label.trim()) {
      throw new Error(`checklistItems[${item.id}].label: required`);
    }
    if (!VALID_GROUPS.has(item.group)) {
      throw new Error(`checklistItems[${item.id}].group: unknown group "${item.group}"`);
    }
    itemIds.add(item.id);
  }

  const pkgIds = new Set<string>();
  let featuredCount = 0;

  for (const pkg of pkgList) {
    const ref = `packages[${pkg.id || 'missing'}]`;
    if (!pkg.id || !ID_PATTERN.test(pkg.id)) {
      throw new Error(`${ref}.id: must be a URL-safe lowercase slug`);
    }
    if (pkgIds.has(pkg.id)) {
      throw new Error(`${ref}.id: duplicate package id`);
    }
    pkgIds.add(pkg.id);

    if (!pkg.name.trim()) throw new Error(`${ref}.name: required`);
    if (!pkg.summary.trim()) throw new Error(`${ref}.summary: required`);
    if (!pkg.bestFor.trim()) throw new Error(`${ref}.bestFor: required`);
    if (!Number.isInteger(pkg.priceUsd) || pkg.priceUsd <= 0 || pkg.priceUsd >= 1000) {
      throw new Error(`${ref}.priceUsd: must be a positive whole dollar amount below 1000`);
    }
    if (!Number.isInteger(pkg.turnaroundDays) || pkg.turnaroundDays < 1 || pkg.turnaroundDays > 14) {
      throw new Error(`${ref}.turnaroundDays: must be a whole number from 1 to 14`);
    }
    if (!pkg.includes.length) {
      throw new Error(`${ref}.includes: must reference at least one checklist item`);
    }

    const seenIncludes = new Set<string>();
    for (const includeId of pkg.includes) {
      if (!itemIds.has(includeId)) {
        throw new Error(`${ref}.includes: unknown checklist item "${includeId}"`);
      }
      if (seenIncludes.has(includeId)) {
        throw new Error(`${ref}.includes: duplicate checklist item "${includeId}"`);
      }
      seenIncludes.add(includeId);
    }

    if (pkg.featured) featuredCount += 1;
  }

  if (featuredCount !== 1) {
    throw new Error(`packages.featured: expected exactly one featured package, found ${featuredCount}`);
  }
}

export function formatUsd(priceUsd: number): string {
  return `$${priceUsd}`;
}

export function formatTurnaround(days: number): string {
  return days === 1 ? '1 day' : `${days} days`;
}

export function getFeaturedPackage(): TuneUpPackage {
  return packages.find(pkg => pkg.featured) ?? packages[0];
}

export function getPackageById(id: string): TuneUpPackage {
  const found = packages.find(pkg => pkg.id === id);
  if (!found) throw new Error(`packages[${id}]: package not found`);
  return found;
}

validatePackages(packages, checklistItems);

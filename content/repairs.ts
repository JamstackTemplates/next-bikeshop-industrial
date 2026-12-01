export type RepairCategory =
  | 'wheels-tires'
  | 'brakes'
  | 'drivetrain'
  | 'e-bike'
  | 'suspension';

export type RepairUnit = 'per wheel' | 'per brake' | 'each';

export interface RepairItem {
  /** Stable URL-safe identifier. */
  id: string;
  /** Repair job name shown on the pegboard tag. */
  name: string;
  /** Category column on the repair board. */
  category: RepairCategory;
  /** Whole-dollar USD starting price ("from $X", 1–999). */
  priceUsd: number;
  /** Optional unit label shown beneath the price. */
  unit?: RepairUnit;
  /** False hangs the tag face-down in a darker shade with its note visible. */
  available: boolean;
  /** Required when available is false; optional detail for available items. */
  note?: string;
}

export const REPAIR_CATEGORIES: readonly { id: RepairCategory; label: string }[] = [
  { id: 'wheels-tires', label: 'Wheels & tires' },
  { id: 'brakes', label: 'Brakes' },
  { id: 'drivetrain', label: 'Drivetrain' },
  { id: 'e-bike', label: 'E-bike' },
  { id: 'suspension', label: 'Suspension' },
];

export const repairs: readonly RepairItem[] = [
  { id: 'flat-fix', name: 'Flat repair with new tube', category: 'wheels-tires', priceUsd: 15, unit: 'per wheel', available: true, note: 'Tube included' },
  { id: 'tire-install', name: 'Tire install', category: 'wheels-tires', priceUsd: 15, unit: 'per wheel', available: true },
  { id: 'tubeless-setup', name: 'Tubeless setup', category: 'wheels-tires', priceUsd: 35, unit: 'per wheel', available: true, note: 'Sealant included' },
  { id: 'wheel-true', name: 'Wheel true', category: 'wheels-tires', priceUsd: 30, unit: 'per wheel', available: true },
  { id: 'spoke-replace', name: 'Spoke replacement', category: 'wheels-tires', priceUsd: 25, unit: 'each', available: true, note: 'Includes re-true' },
  { id: 'brake-adjust', name: 'Brake adjustment', category: 'brakes', priceUsd: 20, unit: 'per brake', available: true },
  { id: 'brake-bleed', name: 'Hydraulic brake bleed', category: 'brakes', priceUsd: 45, unit: 'per brake', available: true },
  { id: 'pad-install', name: 'Brake pad install', category: 'brakes', priceUsd: 15, unit: 'per brake', available: true },
  { id: 'chain-install', name: 'Chain install', category: 'drivetrain', priceUsd: 15, unit: 'each', available: true },
  { id: 'hanger-align', name: 'Derailleur hanger alignment', category: 'drivetrain', priceUsd: 20, unit: 'each', available: true },
  { id: 'cable-replace', name: 'Cable and housing replacement', category: 'drivetrain', priceUsd: 25, unit: 'each', available: true },
  { id: 'bb-install', name: 'Bottom bracket install', category: 'drivetrain', priceUsd: 40, unit: 'each', available: true },
  { id: 'ebike-diagnostic', name: 'E-bike diagnostic', category: 'e-bike', priceUsd: 45, unit: 'each', available: true, note: 'Credited toward an E-bike Service' },
  { id: 'firmware-update', name: 'Firmware update', category: 'e-bike', priceUsd: 25, unit: 'each', available: true, note: 'Where the motor maker allows it' },
  { id: 'fork-lower-service', name: 'Fork lower service', category: 'suspension', priceUsd: 95, unit: 'each', available: false, note: 'Paused until our suspension bench is back in spring' },
];

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_CATEGORIES = new Set<RepairCategory>(REPAIR_CATEGORIES.map(c => c.id));

export function validateRepairs(items: readonly RepairItem[] = repairs): void {
  const seenIds = new Set<string>();
  for (const item of items) {
    const ref = `repairs[${item.id || 'missing'}]`;
    if (!item.id || !ID_PATTERN.test(item.id)) {
      throw new Error(`${ref}.id: must be a URL-safe lowercase slug`);
    }
    if (seenIds.has(item.id)) {
      throw new Error(`${ref}.id: duplicate repair id`);
    }
    seenIds.add(item.id);

    if (!item.name.trim()) {
      throw new Error(`${ref}.name: required`);
    }
    if (!VALID_CATEGORIES.has(item.category)) {
      throw new Error(`${ref}.category: unknown category "${item.category}"`);
    }
    if (!Number.isInteger(item.priceUsd) || item.priceUsd <= 0 || item.priceUsd >= 1000) {
      throw new Error(`${ref}.priceUsd: must be a positive whole dollar amount below 1000`);
    }
    if (!item.available && !item.note?.trim()) {
      throw new Error(`${ref}.note: unavailable repair requires a note`);
    }
  }
}

export function formatFromUsd(priceUsd: number): string {
  return `from $${priceUsd}`;
}

validateRepairs(repairs);

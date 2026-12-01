import { parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

/** Homepage hero headline. Sentences split automatically so the final sentence takes copper styling. */
export const headline: string = "Bring it in rattling. Ride it out quiet.";

/** Public workshop email address, always shown on Contact and in the footer. */
export const publicEmail: string = "workshop@coppercadence.example";

/** Public workshop phone number; leave blank to hide the phone line and tel: link. */
export const publicPhone: string = "(412) 555-0176";

/** Single-line physical address for Find us blocks, OpenStreetMap link and structured data; leave blank to hide. */
export const mapAddress: string = "2417 Smallman Street, Pittsburgh, PA, 15222, US";

/** Short local landmark note shown in Find us blocks; leave blank to hide. */
export const locationNote: string = "In the Strip District, a short ride from the Three Rivers Heritage Trail.";

/** Weekly workshop schedule in site.config.json's timeZone. Leave blank to hide hours and open-now status. */
export const openingSchedule: string = "Tu-Fr 10:00–18:00; Sa 09:00–16:00; Su 11:00–15:00";

export const openingHours: readonly OpeningHours[] = parseOpeningHours(openingSchedule);

export interface Business {
  /** Public workshop email address, always shown on Contact and in the footer. */
  email: string;
  /** Public workshop phone number; leave blank to hide the phone line and tel: link. */
  phone: string;
  /** Street address for the Find us block, OpenStreetMap link and structured data. */
  address: string;
  /** Short local landmark note shown in Find us blocks; leave blank to hide. */
  locationNote: string;
  /** Weekly workshop hours in site.config.json's timeZone. Leave empty to hide hours and open-now status. */
  hours: readonly OpeningHours[];
  /** Days until the next free repair stand slot, shown as "about N days". Most frequent owner edit. */
  leadTimeDays: number;
}

export const business: Business = {
  email: publicEmail,
  phone: publicPhone,
  address: mapAddress,
  locationNote,
  hours: openingHours,
  leadTimeDays: 3,
};

/** True when a physical address is configured; blank address hides Find us address, map link and schema address. */
export function hasAddress(address: string): boolean {
  return Boolean(address.trim());
}

/** Normalize the street address onto a single line for map queries and compact displays. */
export function formatAddressLine(address: string): string {
  return address.trim();
}

/** True when at least one weekday has opening hours configured. */
export function hasOpeningHours(hours: readonly OpeningHours[]): boolean {
  return hours.length > 0 && hours.some(entry => Boolean(entry.opens && entry.closes));
}

export function validateBusiness(value: Business = business): void {
  if (!value.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email.trim())) {
    throw new Error('business.email: valid public email required');
  }
  if (!Number.isInteger(value.leadTimeDays) || value.leadTimeDays < 1 || value.leadTimeDays > 30) {
    throw new Error('business.leadTimeDays: expected a whole number between 1 and 30');
  }
  if (value.hours.length > 0) {
    validateHours(value.hours);
  }
}

validateBusiness(business);

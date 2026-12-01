/** Weekly opening-hours model. Time zone stays in site.config.json. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS[number];
const SHORT_DAYS: Record<Day, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

export interface OpeningHours {
  /** Every weekday occurs exactly once. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
}

/** Parse a compact schedule string like "Tu-Fr 10:00–18:00; Sa 09:00–16:00" into 7 weekday entries. Blank returns []. */
export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule.trim()) return [];
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const hours: OpeningHours[] = DAYS.map(day => ({ day }));
  for (const entry of schedule.split(';')) {
    const match = /^([A-Za-z]{2})(?:-([A-Za-z]{2}))? (\d{2}:\d{2})[–-](\d{2}:\d{2})$/.exec(entry.trim());
    if (!match) throw new Error(`Invalid opening hours: ${entry.trim()}`);
    const [, start, end, opens, closes] = match;
    const first = days.indexOf(start);
    const last = days.indexOf(end ?? start);
    if (first < 0 || last < first) throw new Error(`Invalid opening days: ${entry.trim()}`);
    for (let day = first; day <= last; day++) {
      if (hours[day].opens) throw new Error(`Opening hours repeat ${hours[day].day}`);
      hours[day] = { day: hours[day].day, opens, closes };
    }
  }
  validateHours(hours);
  return hours;
}

export interface WorkshopHoursStatus {
  /** 'open' | 'closed' | 'neutral' (when time zone is missing/invalid or schedule empty). */
  state: 'open' | 'closed' | 'neutral';
  /** Short rubber-stamp word: "Open now", "Closed", or "Hours". */
  stamp: string;
  /** Companion detail: "closes 6:00 pm", "opens Sat 9:00 am", etc. */
  detail: string;
  /** Combined one-line label: "Open now · closes 6:00 pm". */
  label: string;
  /** Today's day name and formatted hours, e.g. "Tue · 10:00 am – 6:00 pm" or "Mon · Closed". */
  todayLine: string;
}

const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

/** Format 24-hour HH:MM into 12-hour workshop notation, e.g. "10:00 am", "6:00 pm". */
export function formatClock12(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const period = h >= 12 ? 'pm' : 'am';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${mStr} ${period}`;
}

/** Format an opening-hours entry for display in tables and boards. */
export function formatHoursRange(entry: OpeningHours): string {
  if (!entry.opens || !entry.closes) return 'Closed';
  return `${formatClock12(entry.opens)} – ${formatClock12(entry.closes)}`;
}

export function validateHours(hours: readonly OpeningHours[]): void {
  for (const day of DAYS) {
    const matches = hours.filter(entry => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !clock.test(opens) || !clock.test(closes) || minutes(opens) >= minutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');
}

/** Browser callers supply the clock; build/static views never compute current availability. */
export function openingLabel(hours: readonly OpeningHours[], timeZone: string, now = new Date()): string {
  const fallback = 'See opening hours';
  if (!timeZone) return fallback;
  validateHours(hours);
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now);
  } catch { return fallback; }
  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const index = DAYS.indexOf(part('weekday') as Day);
  if (index < 0) return fallback;
  const current = Number(part('hour')) * 60 + Number(part('minute'));
  const today = hours.find(entry => entry.day === DAYS[index])!;
  if (today.opens && today.closes && current >= minutes(today.opens) && current < minutes(today.closes)) return `Open now · until ${today.closes}`;
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || current < minutes(entry.opens))) return `Closed · opens ${offset === 0 ? 'today' : day} at ${entry.opens}`;
  }
  return 'Closed · see opening hours';
}

/** Structured open-now status in 12-hour workshop notation, computed in the shop's IANA time zone. */
export function workshopHoursStatus(hours: readonly OpeningHours[], timeZone: string, now = new Date()): WorkshopHoursStatus {
  const neutral: WorkshopHoursStatus = {
    state: 'neutral',
    stamp: 'Hours',
    detail: 'See weekly hours',
    label: 'See weekly hours',
    todayLine: 'See weekly hours',
  };
  if (!timeZone || hours.length === 0) return neutral;
  validateHours(hours);
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now);
  } catch {
    return neutral;
  }
  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const index = DAYS.indexOf(part('weekday') as Day);
  if (index < 0) return neutral;
  const current = Number(part('hour')) * 60 + Number(part('minute'));
  const today = hours.find(entry => entry.day === DAYS[index])!;
  const todayLine = `${SHORT_DAYS[today.day]} · ${formatHoursRange(today)}`;

  if (today.opens && today.closes && current >= minutes(today.opens) && current < minutes(today.closes)) {
    const detail = `closes ${formatClock12(today.closes)}`;
    return {
      state: 'open',
      stamp: 'Open now',
      detail,
      label: `Open now · ${detail}`,
      todayLine,
    };
  }
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || current < minutes(entry.opens))) {
      const when = offset === 0 ? 'today' : SHORT_DAYS[day];
      const detail = `opens ${when} ${formatClock12(entry.opens)}`;
      return {
        state: 'closed',
        stamp: 'Closed',
        detail,
        label: `Closed · ${detail}`,
        todayLine,
      };
    }
  }
  return {
    state: 'closed',
    stamp: 'Closed',
    detail: 'see weekly hours',
    label: 'Closed · see weekly hours',
    todayLine,
  };
}

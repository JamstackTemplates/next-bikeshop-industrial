import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business } from '../content/business.ts';
import { DAYS, openingLabel, parseOpeningHours, validateHours, workshopHoursStatus, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));

test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});

test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});

test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});

test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00', '17:00']) {
    assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  }
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

test('parseOpeningHours parses schedule strings and allows blank schedules', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  const parsed = parseOpeningHours('Tu-Fr 10:00–18:00; Sa 09:00–16:00; Su 11:00–15:00');
  assert.equal(parsed.length, 7);
  assert.equal(parsed[0].opens, undefined);
  assert.equal(parsed[1].opens, '10:00');
  assert.equal(parsed[5].closes, '16:00');
  assert.throws(() => parseOpeningHours('Mo-Mo 18:00–09:00'));
  assert.throws(() => parseOpeningHours('Invalid'));
  if (business.hours.length > 0) {
    assert.doesNotThrow(() => validateHours(business.hours));
  }
});

test('workshop schedule boundaries and 2026 DST days in America/New_York', () => {
  const schedule = parseOpeningHours('Tu-Fr 10:00–18:00; Sa 09:00–16:00; Su 11:00–15:00');
  const shopAt = (iso: string) => workshopHoursStatus(schedule, 'America/New_York', new Date(iso));

  // Tuesday 2026-11-17 (EST = UTC-5): 10:00–18:00
  assert.equal(shopAt('2026-11-17T14:59:00Z').state, 'closed'); // 09:59 EST
  assert.equal(shopAt('2026-11-17T15:00:00Z').state, 'open');   // 10:00 EST
  assert.equal(shopAt('2026-11-17T15:00:00Z').label, 'Open now · closes 6:00 pm');
  assert.equal(shopAt('2026-11-17T22:59:00Z').state, 'open');   // 17:59 EST
  assert.equal(shopAt('2026-11-17T23:00:00Z').state, 'closed'); // 18:00 EST

  // Monday 2026-11-16: closed all day, opens Tue 10:00 am
  assert.equal(shopAt('2026-11-16T17:00:00Z').state, 'closed');
  assert.equal(shopAt('2026-11-16T17:00:00Z').label, 'Closed · opens Tue 10:00 am');

  // Saturday 2026-11-21 (EST = UTC-5): 09:00–16:00
  assert.equal(shopAt('2026-11-21T13:59:00Z').state, 'closed'); // 08:59 EST
  assert.equal(shopAt('2026-11-21T14:00:00Z').state, 'open');   // 09:00 EST
  assert.equal(shopAt('2026-11-21T20:59:00Z').state, 'open');   // 15:59 EST
  assert.equal(shopAt('2026-11-21T21:00:00Z').state, 'closed'); // 16:00 EST

  // Sunday 2026-11-22 (EST = UTC-5): 11:00–15:00
  assert.equal(shopAt('2026-11-22T15:59:00Z').state, 'closed'); // 10:59 EST
  assert.equal(shopAt('2026-11-22T16:00:00Z').state, 'open');   // 11:00 EST
  assert.equal(shopAt('2026-11-22T19:59:00Z').state, 'open');   // 14:59 EST
  assert.equal(shopAt('2026-11-22T20:00:00Z').state, 'closed'); // 15:00 EST

  // DST spring forward: Sunday 8 March 2026 (EDT = UTC-4 after 02:00), opens 11:00 EDT = 15:00Z
  assert.equal(shopAt('2026-03-08T14:59:00Z').state, 'closed');
  assert.equal(shopAt('2026-03-08T15:00:00Z').state, 'open');
  assert.equal(shopAt('2026-03-08T15:00:00Z').label, 'Open now · closes 3:00 pm');

  // DST fall back: Sunday 1 November 2026 (EST = UTC-5 after 02:00), opens 11:00 EST = 16:00Z
  assert.equal(shopAt('2026-11-01T15:59:00Z').state, 'closed');
  assert.equal(shopAt('2026-11-01T16:00:00Z').state, 'open');
  assert.equal(shopAt('2026-11-01T16:00:00Z').label, 'Open now · closes 3:00 pm');
});

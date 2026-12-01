'use client';

import { useEffect, useState } from 'react';
import { hasOpeningHours } from '../content/business';
import { workshopHoursStatus, type OpeningHours, type WorkshopHoursStatus } from '../lib/hours';
import { site } from '../lib/site';
import { OpenStampBadge } from './art/open-stamp';

/**
 * Live workshop open-now stamp.
 * - Renders nothing when hours are empty.
 * - Static / no-JS output is neutral ("See weekly hours") with no live status claim.
 * - Browser computes status in site.timeZone (America/New_York) and refreshes every minute.
 */
export function OpenBadge({
  hours,
  onDark = false,
  showTodayLine = false,
}: {
  hours: readonly OpeningHours[];
  onDark?: boolean;
  showTodayLine?: boolean;
}) {
  const [status, setStatus] = useState<WorkshopHoursStatus | null>(null);

  useEffect(() => {
    if (!hasOpeningHours(hours)) return;
    const update = () => setStatus(workshopHoursStatus(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  if (!hasOpeningHours(hours)) return null;

  const stamp = status ? status.stamp : 'Hours';
  const detail = status ? status.detail : 'See weekly hours';
  const state = status ? status.state : 'neutral';

  return (
    <div className="flex flex-col gap-1.5">
      <OpenStampBadge stamp={stamp} detail={detail} state={state} onDark={onDark} />
      {showTodayLine && status ? (
        <p className={`font-mono text-xs ${onDark ? 'text-board-muted' : 'text-muted'}`}>
          {status.todayLine}
        </p>
      ) : null}
    </div>
  );
}

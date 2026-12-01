export function OpenStampBadge({
  stamp,
  detail,
  state,
  onDark = false,
}: {
  stamp: string;
  detail: string;
  state: 'open' | 'closed' | 'neutral';
  onDark?: boolean;
}) {
  const ringColor =
    state === 'open'
      ? 'var(--patina)'
      : state === 'closed'
        ? 'var(--primary)'
        : onDark
          ? 'var(--board-muted)'
          : 'var(--steel)';

  return (
    <div className="inline-flex items-center gap-3">
      <span className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 64 64"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="29" fill="none" stroke={ringColor} strokeWidth="2.5" />
          <circle cx="32" cy="32" r="24" fill="none" stroke={ringColor} strokeWidth="1.4" strokeDasharray="3 3" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            // Rounded so server and browser trig results serialise identically (avoids hydration mismatches).
            const x1 = Math.round((32 + Math.cos(a) * 25.5) * 100) / 100;
            const y1 = Math.round((32 + Math.sin(a) * 25.5) * 100) / 100;
            const x2 = Math.round((32 + Math.cos(a) * 28.5) * 100) / 100;
            const y2 = Math.round((32 + Math.sin(a) * 28.5) * 100) / 100;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ringColor} strokeWidth="1.5" />;
          })}
        </svg>
        <span
          className="relative -rotate-6 text-center font-display text-[0.72rem] uppercase leading-none tracking-wider"
          style={{ color: ringColor }}
        >
          {stamp}
        </span>
      </span>
      <span className={`font-mono text-xs sm:text-sm ${onDark ? 'text-board-ink' : 'text-ink'}`}>
        {detail}
      </span>
    </div>
  );
}

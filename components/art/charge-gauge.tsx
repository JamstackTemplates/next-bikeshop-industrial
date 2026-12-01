export function ChargeGaugeSegment({
  level,
  total = 5,
}: {
  level: number;
  total?: number;
}) {
  return (
    <svg
      viewBox="0 0 116 28"
      className="h-6 w-28 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="2" y="3" width="104" height="22" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="106" y="9" width="7" height="10" rx="1.5" fill="var(--ink)" />
      {Array.from({ length: total }).map((_, i) => {
        const filled = i < level;
        const fill = filled ? (level <= 2 ? 'var(--primary)' : 'var(--patina)') : 'transparent';
        return (
          <rect
            key={i}
            x={7 + i * 19}
            y="7"
            width="15"
            height="14"
            rx="1.5"
            fill={fill}
            stroke="var(--ink)"
            strokeWidth="1.5"
          />
        );
      })}
    </svg>
  );
}

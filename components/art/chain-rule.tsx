export function ChainRule({ className = '' }: { className?: string }) {
  const links = Array.from({ length: 28 });
  const copperIndex = 17;
  return (
    <div className={`w-full overflow-hidden py-2 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1120 20"
        preserveAspectRatio="xMidYMid slice"
        className="h-4 w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {links.map((_, i) => {
          const x = i * 40;
          const isCopper = i === copperIndex;
          const plateFill = isCopper ? 'var(--primary)' : i % 2 === 0 ? 'var(--steel)' : 'var(--surface-raised)';
          return (
            <g key={i} transform={`translate(${x}, 2)`}>
              <rect
                x="2"
                y="2"
                width="36"
                height="12"
                rx="6"
                fill={plateFill}
                stroke="var(--ink)"
                strokeWidth="1.8"
              />
              {isCopper ? (
                <rect x="8" y="4" width="24" height="3" rx="1.5" fill="var(--copper-bright)" />
              ) : null}
              <circle cx="10" cy="8" r="3" fill="var(--bg)" stroke="var(--ink)" strokeWidth="1.5" />
              <circle cx="30" cy="8" r="3" fill="var(--bg)" stroke="var(--ink)" strokeWidth="1.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

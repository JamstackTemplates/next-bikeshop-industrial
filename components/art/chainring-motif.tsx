export function ChainringMotif({ className = '' }: { className?: string }) {
  const teeth = 36;
  const cx = 160;
  const cy = 160;
  const outerR = 148;
  const valleyR = 134;

  const gearPath = Array.from({ length: teeth })
    .map((_, i) => {
      const a1 = ((i * 360) / teeth) * (Math.PI / 180);
      const a2 = (((i + 0.35) * 360) / teeth) * (Math.PI / 180);
      const a3 = (((i + 0.5) * 360) / teeth) * (Math.PI / 180);
      const a4 = (((i + 0.85) * 360) / teeth) * (Math.PI / 180);
      const p1 = `${(cx + Math.cos(a1) * valleyR).toFixed(1)} ${(cy + Math.sin(a1) * valleyR).toFixed(1)}`;
      const p2 = `${(cx + Math.cos(a2) * outerR).toFixed(1)} ${(cy + Math.sin(a2) * outerR).toFixed(1)}`;
      const p3 = `${(cx + Math.cos(a3) * outerR).toFixed(1)} ${(cy + Math.sin(a3) * outerR).toFixed(1)}`;
      const p4 = `${(cx + Math.cos(a4) * valleyR).toFixed(1)} ${(cy + Math.sin(a4) * valleyR).toFixed(1)}`;
      return `${i === 0 ? 'M' : 'L'}${p1} L${p2} L${p3} L${p4}`;
    })
    .join(' ') + ' Z';

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d={gearPath} fill="var(--surface-raised)" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="118" fill="none" stroke="var(--primary)" strokeWidth="5" />
      <circle cx={cx} cy={cy} r="102" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
      {/* 5 spider arms */}
      {[0, 1, 2, 3, 4].map((arm) => {
        const angle = (arm * 72 - 18) * (Math.PI / 180);
        const x1 = cx + Math.cos(angle) * 34;
        const y1 = cy + Math.sin(angle) * 34;
        const x2 = cx + Math.cos(angle) * 108;
        const y2 = cy + Math.sin(angle) * 108;
        const bx = cx + Math.cos(angle) * 96;
        const by = cy + Math.sin(angle) * 96;
        return (
          <g key={arm}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--steel)" strokeWidth="18" strokeLinecap="round" />
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--ink)" strokeWidth="2" />
            <circle cx={bx} cy={by} r="8" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" />
            <circle cx={bx} cy={by} r="3" fill="var(--bg)" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="36" fill="var(--steel)" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="16" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}

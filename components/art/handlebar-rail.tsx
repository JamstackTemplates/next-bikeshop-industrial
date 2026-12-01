export function HandlebarRail({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 54"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left curved drop end */}
      <path d="M18 46 C8 32 10 18 28 18 L54 18" stroke="var(--ink)" strokeWidth="14" strokeLinecap="round" />
      <circle cx="18" cy="44" r="6" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" />
      {/* Right curved drop end */}
      <path d="M1182 46 C1192 32 1190 18 1172 18 L1146 18" stroke="var(--ink)" strokeWidth="14" strokeLinecap="round" />
      <circle cx="1182" cy="44" r="6" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" />
      {/* Main horizontal bar wrapped in tape */}
      <rect x="44" y="10" width="1112" height="16" rx="8" fill="var(--ink)" />
      {/* Bar tape wrap lines */}
      {Array.from({ length: 42 }).map((_, i) => (
        <line
          key={i}
          x1={70 + i * 25}
          y1="11"
          x2={60 + i * 25}
          y2="25"
          stroke="var(--steel)"
          strokeWidth="2"
          strokeOpacity="0.65"
        />
      ))}
      {/* Copper finishing tape bands */}
      <rect x="498" y="9" width="14" height="18" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="688" y="9" width="14" height="18" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1.5" />
      {/* Central stem clamp */}
      <rect x="572" y="5" width="56" height="26" rx="4" fill="var(--steel)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="584" cy="18" r="3" fill="var(--ink)" />
      <circle cx="616" cy="18" r="3" fill="var(--ink)" />
    </svg>
  );
}

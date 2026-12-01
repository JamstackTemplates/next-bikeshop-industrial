export function DroppedChainArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Concrete workshop floor */}
      <line x1="20" y1="242" x2="540" y2="242" stroke="var(--ink)" strokeWidth="2.5" />

      {/* Rear cassette + derailleur (left) */}
      <circle cx="136" cy="112" r="42" fill="var(--surface-raised)" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx="136" cy="112" r="26" fill="var(--steel)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="136" cy="112" r="10" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
      {/* Rear derailleur arm */}
      <path d="M136 112 L152 162 L138 186" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="152" cy="162" r="9" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="138" cy="186" r="9" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" />

      {/* Front chainring (right) */}
      <circle cx="386" cy="112" r="64" fill="var(--surface-raised)" stroke="var(--ink)" strokeWidth="2.5" strokeDasharray="8 4" />
      <circle cx="386" cy="112" r="54" fill="none" stroke="var(--primary)" strokeWidth="5" />
      <circle cx="386" cy="112" r="42" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i * 72 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={386 + Math.cos(a) * 14}
            y1={112 + Math.sin(a) * 14}
            x2={386 + Math.cos(a) * 44}
            y2={112 + Math.sin(a) * 44}
            stroke="var(--steel)"
            strokeWidth="8"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="386" cy="112" r="15" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="386" cy="112" r="6" fill="var(--bg)" />

      {/* Slipped chain hanging in a loose loop to the floor */}
      <path
        d="M136 72 C210 66 280 96 322 140 C346 164 358 238 286 238 C214 238 206 186 138 186"
        stroke="var(--ink)"
        strokeWidth="6"
        strokeDasharray="10 5"
        strokeLinecap="round"
        fill="none"
      />
      {/* One copper master link resting on the floor loop */}
      <rect x="272" y="230" width="26" height="12" rx="6" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="279" cy="236" r="2.2" fill="var(--bg)" />
      <circle cx="291" cy="236" r="2.2" fill="var(--bg)" />

      {/* Tire lever lying on the concrete floor nearby */}
      <g transform="translate(418, 224) rotate(-6)">
        <path d="M0 10 L76 4 C84 3 86 13 78 15 L4 18 C-2 18 -2 10 0 10 Z" fill="var(--patina)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="14" cy="13.5" r="2.5" fill="var(--bg)" />
      </g>
    </svg>
  );
}

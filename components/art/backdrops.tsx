import { useId } from 'react';

/**
 * Decorative section backdrops. All are aria-hidden, contain no text and use theme tokens so they
 * work in light and dark mode. Place them in an absolutely positioned layer behind section content.
 */

/** A large, faint three-cross laced wheel, drawn in currentColor. */
export function GhostWheel({ className = '' }: { className?: string }) {
  const cx = 200;
  const cy = 200;
  const spokes = Array.from({ length: 32 }, (_, i) => {
    const side = i % 2 === 0 ? 1 : -1;
    const hubAngle = ((i * 360) / 32) * (Math.PI / 180);
    const rimAngle = hubAngle + side * (34 * Math.PI) / 180;
    return {
      x1: cx + Math.cos(hubAngle) * 18,
      y1: cy + Math.sin(hubAngle) * 18,
      x2: cx + Math.cos(rimAngle) * 160,
      y2: cy + Math.sin(rimAngle) * 160,
    };
  });
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      <circle cx={cx} cy={cy} r="194" stroke="currentColor" strokeWidth="14" strokeDasharray="3 7" />
      <circle cx={cx} cy={cy} r="184" stroke="currentColor" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="170" stroke="currentColor" strokeWidth="3" />
      <circle cx={cx} cy={cy} r="161" stroke="currentColor" strokeWidth="1.5" />
      {spokes.map((s, i) => (
        <line
          key={i}
          x1={s.x1.toFixed(1)}
          y1={s.y1.toFixed(1)}
          x2={s.x2.toFixed(1)}
          y2={s.y2.toFixed(1)}
          stroke="currentColor"
          strokeWidth="1.2"
        />
      ))}
      <circle cx={cx} cy={cy} r="22" stroke="currentColor" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="8" fill="currentColor" />
      <rect x="196" y="28" width="8" height="12" rx="2" fill="currentColor" />
    </svg>
  );
}

const SHADOW_TOOLS = [
  // Combination wrench
  <g key="wrench">
    <rect x="90" y="44" width="20" height="150" rx="8" />
    <circle cx="100" cy="44" r="24" />
    <path d="M78 196 L100 176 L122 196 L114 222 L86 222 Z" />
  </g>,
  // Hex key set (L-shaped keys)
  <g key="hex">
    <rect x="28" y="252" width="12" height="118" rx="3" />
    <rect x="28" y="358" width="54" height="12" rx="3" />
    <rect x="48" y="262" width="10" height="94" rx="3" />
    <rect x="48" y="346" width="42" height="10" rx="3" />
  </g>,
  // Screwdriver
  <g key="driver">
    <rect x="128" y="248" width="34" height="86" rx="14" />
    <rect x="140" y="330" width="10" height="96" rx="3" />
    <path d="M140 424 H150 L148 440 H142 Z" />
  </g>,
  // Tire levers
  <g key="levers">
    <rect x="30" y="430" width="20" height="112" rx="10" />
    <rect x="62" y="440" width="20" height="112" rx="10" />
  </g>,
  // Pedal spanner
  <g key="spanner">
    <rect x="138" y="470" width="16" height="100" rx="6" />
    <path d="M128 470 L136 450 H156 L164 470 Z" />
  </g>,
];

/**
 * A painted tool "shadow board": silhouettes of the tools that are currently out on the stand.
 * Sits on pegboard backgrounds.
 */
export function ShadowBoard({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 580" aria-hidden="true" className={className}>
      {/* Outline pass: thick stroke underneath so only the outer contour shows */}
      <g fill="var(--shadow-outline)" stroke="var(--shadow-outline)" strokeWidth="5" strokeLinejoin="round">
        {SHADOW_TOOLS}
      </g>
      {/* Paint pass */}
      <g fill="var(--shadow-paint)" stroke="var(--shadow-paint)" strokeWidth="0.01">
        {SHADOW_TOOLS}
      </g>
      {/* Hanging pegs */}
      <g fill="var(--ink)" opacity="0.55">
        <circle cx="100" cy="14" r="3.5" />
        <circle cx="43" cy="240" r="3.5" />
        <circle cx="145" cy="236" r="3.5" />
        <circle cx="56" cy="418" r="3.5" />
        <circle cx="146" cy="440" r="3.5" />
      </g>
    </svg>
  );
}

/** Copper circuit traces with solder pads, for the e-bike bands. */
export function CircuitTraces({ className = '', padFill = 'var(--board-bg)' }: { className?: string; padFill?: string }) {
  const traces = [
    'M0 60 H120 L150 90 H300 L330 60 H420',
    'M0 110 H90 L120 140 H240',
    'M600 40 H500 L470 70 H380 L350 100 H330',
    'M600 300 H470 L440 270 H330 L300 300 H180',
    'M0 330 H70 L100 300 H150',
    'M600 350 H540 L510 380 H380',
    'M240 140 V220 L270 250 H330',
    'M420 60 V150 L450 180 H600',
  ];
  const pads: [number, number][] = [
    [420, 60], [240, 140], [330, 100], [180, 300], [150, 300], [380, 380], [330, 250], [600, 180],
  ];
  return (
    <svg viewBox="0 0 600 400" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <g stroke="var(--copper-bright)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {traces.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {pads.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="7" fill={padFill} stroke="var(--copper-bright)" strokeWidth="2.5" />
          <circle cx={x} cy={y} r="2.5" fill="var(--copper-bright)" />
        </g>
      ))}
    </svg>
  );
}

/** A long tire-track print: staggered tread knobs, drawn in currentColor. */
export function TreadTrack({ className = '' }: { className?: string }) {
  const id = `tread-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg width="100%" height="56" aria-hidden="true" className={className}>
      <defs>
        <pattern id={id} width="36" height="56" patternUnits="userSpaceOnUse">
          <rect x="2" y="4" width="14" height="10" rx="3" fill="currentColor" />
          <rect x="20" y="16" width="12" height="9" rx="3" fill="currentColor" />
          <rect x="6" y="23" width="10" height="10" rx="3" fill="currentColor" />
          <rect x="20" y="31" width="12" height="9" rx="3" fill="currentColor" />
          <rect x="2" y="42" width="14" height="10" rx="3" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="56" fill={`url(#${id})`} />
    </svg>
  );
}

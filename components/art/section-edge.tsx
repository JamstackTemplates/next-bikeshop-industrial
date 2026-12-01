import { useId, type ReactNode } from 'react';

/**
 * Inked section edges drawn from bike parts. Each edge is a strip filled with its section's colour that
 * either rises above the section (`side="top"`) or hangs below it (`side="bottom"`), so the boundary
 * reads as chainring teeth, chain rollers, tire tread, a workshop ruler or a ticket perforation.
 * The parent section must be `relative` and must not clip overflow.
 */
export type EdgeShape = 'teeth' | 'rollers' | 'tread' | 'ruler' | 'perforation';

// Profiles are drawn in the "rising" orientation: the section colour fills from the profile down to the strip's base.
const SHAPES: Record<EdgeShape, { width: number; height: number; profile: string; extra?: (stroke: string) => ReactNode }> = {
  teeth: {
    width: 40,
    height: 24,
    profile: 'M0 19 H8 L13.5 5 Q14.5 3 16.5 3 H23.5 Q25.5 3 26.5 5 L32 19 H40',
  },
  rollers: {
    width: 28,
    height: 22,
    profile: 'M0 18 H3 A11 11 0 0 1 25 18 H28',
    extra: (stroke) => (
      <>
        <circle cx="14" cy="15" r="5" fill="none" stroke={stroke} strokeWidth="1.5" />
        <circle cx="14" cy="15" r="2" fill={stroke} />
      </>
    ),
  },
  tread: {
    width: 40,
    height: 18,
    profile: 'M0 13 H3 V6.5 Q3 5 4.5 5 H14.5 Q16 5 16 6.5 V13 H22 V9.5 Q22 8.5 23 8.5 H33 Q34 8.5 34 9.5 V13 H40',
  },
  ruler: {
    width: 60,
    height: 18,
    profile: 'M0 3 H60',
    extra: (stroke) => (
      <g stroke={stroke} strokeWidth="1.5">
        <line x1="1" y1="3" x2="1" y2="15" />
        {[6, 12, 18, 24, 36, 42, 48, 54].map((x) => (
          <line key={x} x1={x} y1="3" x2={x} y2="8" />
        ))}
        <line x1="30" y1="3" x2="30" y2="11" />
      </g>
    ),
  },
  perforation: {
    width: 14,
    height: 18,
    profile: 'M0 13 L7 4 L14 13',
  },
};

export function SectionEdge({
  shape,
  side,
  fill,
  stroke = 'var(--ink)',
}: {
  shape: EdgeShape;
  side: 'top' | 'bottom';
  /** CSS colour matching the section this edge belongs to, e.g. `var(--surface-raised)`. */
  fill: string;
  stroke?: string;
}) {
  const id = `edge-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const { width, height, profile, extra } = SHAPES[shape];
  const area = shape === 'ruler' ? `M0 3 H${width} V${height} H0 Z` : `${profile} V${height} H0 Z`;

  return (
    <div
      aria-hidden="true"
      className={`deco pointer-events-none absolute inset-x-0 z-10 ${
        side === 'top' ? 'bottom-full -mb-px' : 'top-full -mt-px -scale-y-100'
      }`}
    >
      <svg width="100%" height={height} className="block">
        <defs>
          <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse">
            <path d={area} fill={fill} />
            <path d={profile} fill="none" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            {extra?.(stroke)}
          </pattern>
        </defs>
        <rect width="100%" height={height} fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

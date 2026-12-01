'use client';

export interface EbikeHotspot {
  number: number;
  cx: number;
  cy: number;
  partId: string;
  label: string;
}

export const EBIKE_HOTSPOTS: readonly EbikeHotspot[] = [
  { number: 1, cx: 344, cy: 256, partId: 'motor', label: 'Mid-drive motor' },
  { number: 2, cx: 432, cy: 186, partId: 'battery', label: 'Down-tube battery' },
  { number: 3, cx: 468, cy: 84, partId: 'display', label: 'Bar display' },
  { number: 4, cx: 318, cy: 274, partId: 'torque-sensor', label: 'Torque sensor' },
  { number: 5, cx: 554, cy: 276, partId: 'brakes', label: 'Hydraulic disc brakes' },
  { number: 6, cx: 170, cy: 276, partId: 'drivetrain', label: 'Chain and cassette' },
];

export function EbikeCutaway({
  activePartId,
  onSelectPart,
  interactive = false,
  onDark = false,
  className = '',
}: {
  activePartId?: string;
  onSelectPart?: (partId: string) => void;
  interactive?: boolean;
  onDark?: boolean;
  className?: string;
}) {
  const strokeMain = onDark ? '#EEE7DC' : 'var(--ink)';
  const frameFill = onDark ? '#2B3137' : 'var(--steel)';
  const rimStroke = onDark ? 'var(--copper-bright)' : 'var(--primary)';
  const spokeStroke = onDark ? '#8C979B' : 'var(--steel)';
  const surfaceFill = onDark ? '#1B1F23' : 'var(--surface)';

  return (
    <svg
      viewBox="0 0 720 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={interactive ? 'img' : undefined}
      aria-label={interactive ? 'E-bike cutaway showing motor, battery, display, torque sensor, brakes and drivetrain' : undefined}
      aria-hidden={interactive ? undefined : true}
      className={className}
    >
      {/* Ground line */}
      <line x1="24" y1="364" x2="696" y2="364" stroke={strokeMain} strokeOpacity="0.35" strokeWidth="2" />

      {/* Rear Wheel */}
      <g>
        <circle cx="170" cy="276" r="84" stroke={strokeMain} strokeWidth="12" fill="none" />
        <circle cx="170" cy="276" r="76" stroke={rimStroke} strokeWidth="5" fill="none" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1="170"
              y1="276"
              x2={170 + Math.cos(a) * 73}
              y2={276 + Math.sin(a) * 73}
              stroke={spokeStroke}
              strokeWidth="1.4"
            />
          );
        })}
        {/* Rear disc rotor */}
        <circle cx="170" cy="276" r="28" fill="none" stroke={spokeStroke} strokeWidth="3" strokeDasharray="6 3" />
        {/* Cassette */}
        <circle cx="170" cy="276" r="20" fill={surfaceFill} stroke={strokeMain} strokeWidth="2" />
        <circle cx="170" cy="276" r="11" fill={rimStroke} stroke={strokeMain} strokeWidth="1.5" />
        <circle cx="170" cy="276" r="5" fill={strokeMain} />
      </g>

      {/* Front Wheel */}
      <g>
        <circle cx="554" cy="276" r="84" stroke={strokeMain} strokeWidth="12" fill="none" />
        <circle cx="554" cy="276" r="76" stroke={rimStroke} strokeWidth="5" fill="none" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1="554"
              y1="276"
              x2={554 + Math.cos(a) * 73}
              y2={276 + Math.sin(a) * 73}
              stroke={spokeStroke}
              strokeWidth="1.4"
            />
          );
        })}
        {/* Front hydraulic disc rotor + caliper */}
        <circle cx="554" cy="276" r="30" fill="none" stroke={rimStroke} strokeWidth="3.5" strokeDasharray="7 3" />
        <rect x="520" y="250" width="16" height="22" rx="3" fill="var(--patina)" stroke={strokeMain} strokeWidth="2" />
        <circle cx="554" cy="276" r="9" fill={surfaceFill} stroke={strokeMain} strokeWidth="2" />
      </g>

      {/* Frame stays */}
      <line x1="170" y1="276" x2="294" y2="152" stroke={frameFill} strokeWidth="10" strokeLinecap="round" />
      <line x1="170" y1="276" x2="294" y2="152" stroke={strokeMain} strokeWidth="2" />
      <line x1="170" y1="276" x2="332" y2="274" stroke={frameFill} strokeWidth="11" strokeLinecap="round" />
      <line x1="170" y1="276" x2="332" y2="274" stroke={strokeMain} strokeWidth="2" />

      {/* Seat tube & Top tube */}
      <line x1="294" y1="152" x2="332" y2="274" stroke={frameFill} strokeWidth="16" strokeLinecap="round" />
      <line x1="294" y1="152" x2="332" y2="274" stroke={strokeMain} strokeWidth="2" />
      <line x1="294" y1="152" x2="480" y2="128" stroke={frameFill} strokeWidth="14" strokeLinecap="round" />
      <line x1="294" y1="152" x2="480" y2="128" stroke={strokeMain} strokeWidth="2" />

      {/* Oversized Down Tube with CUTAWAY BATTERY */}
      <path
        d="M342 254 L478 134 L498 156 L362 276 Z"
        fill={frameFill}
        stroke={strokeMain}
        strokeWidth="2.5"
      />
      {/* Cutaway battery window showing lithium cells */}
      <g transform="rotate(-41.5, 420, 205)">
        <rect x="366" y="191" width="108" height="28" rx="4" fill={surfaceFill} stroke={rimStroke} strokeWidth="2.2" />
        {[0, 1, 2, 3, 4].map((cell) => (
          <rect
            key={cell}
            x={373 + cell * 19}
            y="196"
            width="14"
            height="18"
            rx="2"
            fill={cell < 4 ? 'var(--patina)' : 'var(--copper-bright)'}
            stroke={strokeMain}
            strokeWidth="1.5"
          />
        ))}
      </g>

      {/* Head tube & front fork */}
      <line x1="478" y1="112" x2="496" y2="168" stroke={frameFill} strokeWidth="18" strokeLinecap="round" />
      <line x1="478" y1="112" x2="496" y2="168" stroke={strokeMain} strokeWidth="2" />
      <line x1="496" y1="168" x2="554" y2="276" stroke={frameFill} strokeWidth="13" strokeLinecap="round" />
      <line x1="496" y1="168" x2="554" y2="276" stroke={strokeMain} strokeWidth="2" />

      {/* Seatpost & Saddle */}
      <line x1="294" y1="152" x2="280" y2="96" stroke={spokeStroke} strokeWidth="9" strokeLinecap="round" />
      <path d="M244 96 C268 88 304 90 322 98 C316 106 294 106 272 106 C256 106 246 104 244 96 Z" fill={strokeMain} />

      {/* Stem, Swept Bar & Bar Display */}
      <path d="M478 112 L470 84 L496 84" stroke={spokeStroke} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M438 92 L506 82" stroke={strokeMain} strokeWidth="8" strokeLinecap="round" />
      {/* Bar display unit */}
      <rect x="454" y="66" width="30" height="18" rx="3" fill={surfaceFill} stroke={rimStroke} strokeWidth="2.2" />
      <line x1="460" y1="73" x2="478" y2="73" stroke="var(--patina)" strokeWidth="2.5" />
      <line x1="460" y1="78" x2="472" y2="78" stroke={rimStroke} strokeWidth="2" />

      {/* Mid-drive Motor Housing with Cutaway Copper Windings & Torque Sensor */}
      <rect x="304" y="242" width="66" height="52" rx="18" fill={surfaceFill} stroke={strokeMain} strokeWidth="2.5" />
      {/* Copper stator ring inside cutaway */}
      <circle cx="342" cy="268" r="18" fill="none" stroke={rimStroke} strokeWidth="6" strokeDasharray="5 3" />
      <circle cx="342" cy="268" r="9" fill={frameFill} stroke={strokeMain} strokeWidth="2" />
      {/* Torque sensor collar */}
      <circle cx="320" cy="274" r="10" fill="var(--patina)" stroke={strokeMain} strokeWidth="2" />
      <circle cx="320" cy="274" r="4" fill={surfaceFill} />

      {/* Chainline */}
      <line x1="170" y1="256" x2="342" y2="250" stroke={strokeMain} strokeWidth="3" strokeDasharray="6 3" />
      <line x1="170" y1="296" x2="342" y2="288" stroke={strokeMain} strokeWidth="3" strokeDasharray="6 3" />
      {/* Rear derailleur */}
      <path d="M170 276 L182 308 L174 320" stroke={strokeMain} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Six numbered hotspot circles (numbers only) */}
      {EBIKE_HOTSPOTS.map((spot) => {
        const isActive = activePartId === spot.partId;
        const fill = isActive ? 'var(--primary)' : 'var(--tag)';
        const textFill = isActive ? '#FFFFFF' : '#1D1B19';

        if (interactive && onSelectPart) {
          return (
            <g
              key={spot.partId}
              role="button"
              tabIndex={0}
              aria-label={`Part ${spot.number}: ${spot.label}`}
              aria-pressed={isActive}
              onClick={() => onSelectPart(spot.partId)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPart(spot.partId);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {isActive ? (
                <circle cx={spot.cx} cy={spot.cy} r="21" fill="none" stroke="var(--copper-bright)" strokeWidth="2.5" strokeDasharray="4 3" />
              ) : null}
              <circle cx={spot.cx} cy={spot.cy} r="15" fill={fill} stroke={strokeMain} strokeWidth="2.2" />
              <text
                x={spot.cx}
                y={spot.cy + 5}
                textAnchor="middle"
                fill={textFill}
                fontFamily="monospace"
                fontWeight="700"
                fontSize="14"
              >
                {spot.number}
              </text>
            </g>
          );
        }

        return (
          <g key={spot.partId}>
            <circle cx={spot.cx} cy={spot.cy} r="14" fill="var(--tag)" stroke={strokeMain} strokeWidth="2" />
            <text
              x={spot.cx}
              y={spot.cy + 5}
              textAnchor="middle"
              fill="#1D1B19"
              fontFamily="monospace"
              fontWeight="700"
              fontSize="13"
            >
              {spot.number}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

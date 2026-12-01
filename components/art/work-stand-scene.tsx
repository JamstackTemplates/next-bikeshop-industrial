export function WorkStandScene({
  className = '',
  idPrefix = 'ws',
}: {
  className?: string;
  idPrefix?: string;
}) {
  const pegId = `${idPrefix}-peg`;
  const hatchId = `${idPrefix}-hatch`;
  return (
    <svg
      viewBox="0 0 760 540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id={pegId} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="2.2" fill="var(--peg-hole)" />
        </pattern>
        <pattern id={hatchId} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--ink)" strokeOpacity="0.16" strokeWidth="1.5" />
        </pattern>
      </defs>

      {/* Pegboard wall backdrop */}
      <rect x="24" y="18" width="712" height="390" rx="4" fill="var(--surface-raised)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <rect x="24" y="18" width="712" height="390" rx="4" fill={`url(#${pegId})`} />
      {/* Steel top trim rail on pegboard */}
      <rect x="24" y="18" width="712" height="16" fill="var(--steel)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <rect x="24" y="18" width="712" height="16" fill={`url(#${hatchId})`} />

      {/* Workshop floor concrete slab */}
      <rect x="0" y="408" width="760" height="132" fill="var(--bg)" />
      <line x1="0" y1="408" x2="760" y2="408" stroke="var(--ink)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />

      {/* --- PEGBOARD TOOLS (left to right) --- */}
      {/* 1. Torque wrench (left) */}
      <g>
        <circle cx="84" cy="64" r="4" fill="var(--ink)" />
        <rect x="76" y="64" width="16" height="150" rx="3" fill="var(--steel)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <rect x="76" y="64" width="16" height="150" rx="3" fill={`url(#${hatchId})`} />
        <rect x="73" y="164" width="22" height="54" rx="4" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <rect x="76" y="166" width="5" height="50" fill="var(--copper-bright)" />
        <circle cx="84" cy="74" r="9" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <rect x="81" y="71" width="6" height="6" fill="var(--ink)" />
      </g>

      {/* 2. Hex key set (L-keys hanging in graduated sizes) */}
      <g>
        <rect x="132" y="64" width="78" height="10" rx="2" fill="var(--ink)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${142 + i * 14} 70 L${142 + i * 14} ${145 - i * 11} L${152 + i * 14} ${145 - i * 11}`}
            stroke="var(--ink)"
            strokeWidth={4 - i * 0.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </g>

      {/* 3. Spoke wrench (copper-ringed) */}
      <g>
        <circle cx="256" cy="70" r="3.5" fill="var(--ink)" />
        <circle cx="256" cy="96" r="22" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d="M242 84 A18 18 0 0 1 268 82" stroke="var(--copper-bright)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="256" cy="96" r="9" fill="var(--surface-raised)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <rect x="253" y="104" width="6" height="14" fill="var(--surface-raised)" />
      </g>

      {/* 4. Pair of tire levers */}
      <g>
        <circle cx="322" cy="68" r="3.5" fill="var(--ink)" />
        <path d="M316 68 L328 68 L326 142 C326 149 314 149 314 142 Z" fill="var(--patina)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <circle cx="346" cy="68" r="3.5" fill="var(--ink)" />
        <path d="M340 68 L352 68 L350 142 C350 149 338 149 338 142 Z" fill="var(--patina)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </g>

      {/* 5. Coil of brake/shift cable housing (upper right) */}
      <g>
        <circle cx="640" cy="66" r="4" fill="var(--ink)" />
        <circle cx="640" cy="126" r="54" stroke="var(--ink)" strokeWidth="7" fill="none" />
        <circle cx="640" cy="126" r="46" stroke="var(--steel)" strokeWidth="4" fill="none" />
        <circle cx="640" cy="126" r="38" stroke="var(--ink)" strokeWidth="3" fill="none" />
        <rect x="633" y="64" width="14" height="18" rx="2" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </g>

      {/* --- HEAVY REPAIR STAND --- */}
      {/* Base legs */}
      <path d="M320 492 L416 472 L528 498 L516 512 L416 490 L332 508 Z" fill="var(--steel)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M320 492 L416 472 L528 498 L516 512 L416 490 L332 508 Z" fill={`url(#${hatchId})`} />
      {/* Stand vertical mast */}
      <rect x="404" y="160" width="24" height="328" fill="var(--steel)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <rect x="404" y="160" width="24" height="328" fill={`url(#${hatchId})`} />
      {/* Stand collar & height knob */}
      <rect x="398" y="310" width="36" height="22" rx="3" fill="var(--ink)" />
      <rect x="434" y="316" width="16" height="10" rx="2" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {/* Tool tray on stand */}
      <path d="M380 356 L454 356 L448 370 L386 370 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {/* Horizontal clamp arm */}
      <rect x="360" y="166" width="76" height="18" rx="3" fill="var(--ink)" />
      {/* Copper clamp jaws holding seatpost */}
      <rect x="336" y="160" width="30" height="30" rx="4" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <rect x="340" y="163" width="8" height="24" fill="var(--copper-bright)" />

      {/* --- REAR WHEEL (mounted on frame; front wheel is off) --- */}
      <g>
        {/* Tire */}
        <circle cx="192" cy="348" r="102" stroke="var(--ink)" strokeWidth="14" fill="none" />
        {/* Copper rim */}
        <circle cx="192" cy="348" r="93" stroke="var(--primary)" strokeWidth="6" fill="none" />
        <circle cx="192" cy="348" r="90" stroke="var(--copper-bright)" strokeWidth="2" fill="none" />
        {/* Spokes */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x2 = 192 + Math.cos(angle) * 89;
          const y2 = 348 + Math.sin(angle) * 89;
          return <line key={i} x1="192" y1="348" x2={x2} y2={y2} stroke="var(--steel)" strokeWidth="1.5" />;
        })}
        {/* Cassette & hub */}
        <circle cx="192" cy="348" r="24" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <circle cx="192" cy="348" r="16" fill="var(--steel)" stroke="var(--ink)" strokeWidth="1.5" />
        <circle cx="192" cy="348" r="7" fill="var(--ink)" />
      </g>

      {/* --- LUGGED STEEL FRAME WITH BRAZED COPPER LUGS --- */}
      {/* Rear stays */}
      <line x1="192" y1="348" x2="342" y2="226" stroke="var(--steel)" strokeWidth="9" strokeLinecap="round" />
      <line x1="192" y1="348" x2="342" y2="226" stroke="var(--ink)" strokeWidth="2" />
      <line x1="192" y1="348" x2="376" y2="352" stroke="var(--steel)" strokeWidth="10" strokeLinecap="round" />
      <line x1="192" y1="348" x2="376" y2="352" stroke="var(--ink)" strokeWidth="2" />

      {/* Main triangle tubes (brushed steel) */}
      {/* Seat tube */}
      <line x1="342" y1="226" x2="376" y2="352" stroke="var(--steel)" strokeWidth="14" strokeLinecap="round" />
      <line x1="342" y1="226" x2="376" y2="352" stroke="var(--ink)" strokeWidth="2" />
      {/* Top tube */}
      <line x1="342" y1="226" x2="520" y2="218" stroke="var(--steel)" strokeWidth="14" strokeLinecap="round" />
      <line x1="342" y1="226" x2="520" y2="218" stroke="var(--ink)" strokeWidth="2" />
      {/* Down tube */}
      <line x1="376" y1="352" x2="532" y2="254" stroke="var(--steel)" strokeWidth="16" strokeLinecap="round" />
      <line x1="376" y1="352" x2="532" y2="254" stroke="var(--ink)" strokeWidth="2" />
      {/* Head tube */}
      <line x1="518" y1="208" x2="540" y2="274" stroke="var(--steel)" strokeWidth="17" strokeLinecap="round" />
      <line x1="518" y1="208" x2="540" y2="274" stroke="var(--ink)" strokeWidth="2" />

      {/* Blank head-badge shield plate on head tube (no text) */}
      <path d="M527 224 L539 224 L541 242 L534 248 L527 242 Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1.8" />
      <path d="M530 227 L533 227 L533 243 L530 241 Z" fill="var(--copper-bright)" />

      {/* Front fork (empty dropouts — front wheel is off) */}
      <path d="M540 274 L574 374 C578 384 584 388 592 388" stroke="var(--steel)" strokeWidth="12" strokeLinecap="round" fill="none" />
      <path d="M540 274 L574 374 C578 384 584 388 592 388" stroke="var(--ink)" strokeWidth="2" fill="none" />
      {/* Fork dropout */}
      <circle cx="592" cy="388" r="7" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <circle cx="592" cy="388" r="3" fill="var(--bg)" />

      {/* Brazed Copper Lugs with highlight bands */}
      {/* Seat cluster lug */}
      <path d="M332 216 L362 216 L362 232 L352 246 L336 246 Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M336 220 L356 220 L356 225 L336 225 Z" fill="var(--copper-bright)" />
      {/* Upper head lug */}
      <path d="M500 210 L526 206 L532 226 L502 228 Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M504 214 L524 212 L526 217 L504 218 Z" fill="var(--copper-bright)" />
      {/* Lower head lug */}
      <path d="M514 252 L542 246 L548 272 L522 270 Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M518 256 L540 252 L542 257 L520 260 Z" fill="var(--copper-bright)" />
      {/* Bottom bracket shell & crankset */}
      <circle cx="376" cy="352" r="28" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <circle cx="376" cy="352" r="20" fill="none" stroke="var(--primary)" strokeWidth="4" />
      <circle cx="376" cy="352" r="9" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {/* Crank arm + pedal */}
      <line x1="376" y1="352" x2="416" y2="410" stroke="var(--ink)" strokeWidth="8" strokeLinecap="round" />
      <rect x="404" y="406" width="28" height="9" rx="2" fill="var(--steel)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />

      {/* Chain & rear derailleur */}
      <line x1="192" y1="326" x2="376" y2="324" stroke="var(--ink)" strokeWidth="3" strokeDasharray="5 3" />
      <line x1="192" y1="372" x2="376" y2="378" stroke="var(--ink)" strokeWidth="3" strokeDasharray="5 3" />
      <path d="M192 348 L206 382 L198 394" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="204" cy="378" r="5" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="198" cy="394" r="5" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1.5" />

      {/* Seatpost & Saddle */}
      <line x1="342" y1="226" x2="325" y2="146" stroke="var(--steel)" strokeWidth="10" strokeLinecap="round" />
      <line x1="342" y1="226" x2="325" y2="146" stroke="var(--ink)" strokeWidth="2" />
      <path d="M286 144 C308 136 346 138 366 146 C362 156 342 154 320 154 C302 154 288 152 286 144 Z" fill="var(--ink)" />

      {/* Stem & Drop Handlebars */}
      <path d="M518 208 L508 164 L558 162" stroke="var(--steel)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M518 208 L508 164 L558 162" stroke="var(--ink)" strokeWidth="2" fill="none" />
      {/* Wrapped drop bar */}
      <path d="M558 162 L606 164 C624 166 628 192 612 204 L574 214" stroke="var(--ink)" strokeWidth="12" strokeLinecap="round" fill="none" />
      <path d="M558 162 L606 164 C624 166 628 192 612 204 L574 214" stroke="var(--primary)" strokeWidth="3" strokeDasharray="6 6" fill="none" />
      {/* Brake hood */}
      <path d="M602 150 C616 148 626 160 622 174 L608 176 Z" fill="var(--ink)" />

      {/* --- MANILA SERVICE TAG HANGING FROM HANDLEBAR --- */}
      <g transform="translate(560, 174)">
        {/* String */}
        <path d="M24 0 C22 18 28 30 24 44" stroke="var(--ink)" strokeWidth="2" fill="none" />
        {/* Tag body */}
        <g transform="rotate(-4, 24, 44)">
          <path d="M8 42 L40 42 L50 54 L50 132 L-2 132 L-2 54 Z" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          {/* Reinforced copper eyelet */}
          <circle cx="24" cy="54" r="6" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1.8" />
          <circle cx="24" cy="54" r="2.5" fill="var(--surface-raised)" />
          {/* Generic trade text: SERVICE */}
          <text x="24" y="80" textAnchor="middle" fill="#1D1B19" fontFamily="monospace" fontWeight="700" fontSize="9" letterSpacing="1">SERVICE</text>
          <line x1="6" y1="90" x2="42" y2="90" stroke="#1D1B19" strokeWidth="1.5" />
          <line x1="6" y1="102" x2="38" y2="102" stroke="#1D1B19" strokeOpacity="0.5" strokeWidth="1.5" />
          <line x1="6" y1="112" x2="34" y2="112" stroke="#1D1B19" strokeOpacity="0.5" strokeWidth="1.5" />
          <line x1="6" y1="122" x2="28" y2="122" stroke="#1D1B19" strokeOpacity="0.5" strokeWidth="1.5" />
        </g>
      </g>
    </svg>
  );
}

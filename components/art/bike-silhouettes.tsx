export type BikeType = 'road' | 'gravel' | 'mountain' | 'commuter' | 'cargo' | 'kids' | 'ebike';

export function BikeSilhouette({ type, className = 'h-16 w-24' }: { type: BikeType; className?: string }) {
  const s = 'var(--ink)';
  const c = 'var(--primary)';

  switch (type) {
    case 'road':
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <circle cx="28" cy="52" r="18" stroke={s} strokeWidth="2.5" />
          <circle cx="92" cy="52" r="18" stroke={s} strokeWidth="2.5" />
          <path d="M28 52 L54 52 L82 26 L46 26 Z" stroke={s} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M46 26 L42 18 M36 18 L50 18" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M92 52 L80 22 L92 22 C98 22 98 32 90 34" stroke={s} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'gravel':
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <circle cx="28" cy="52" r="18" stroke={s} strokeWidth="3.2" />
          <circle cx="92" cy="52" r="18" stroke={s} strokeWidth="3.2" />
          <path d="M28 52 L56 52 L82 28 L46 29 Z" stroke={s} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M52 29 L76 28 L66 42 Z" fill={c} fillOpacity="0.35" stroke={c} strokeWidth="2" />
          <path d="M46 29 L43 20 M36 20 L50 20" stroke={s} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M92 52 L80 22 L92 22 C99 24 98 35 89 35" stroke={s} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'mountain':
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <circle cx="26" cy="52" r="19" stroke={s} strokeWidth="3.5" strokeDasharray="5 2" />
          <circle cx="94" cy="52" r="19" stroke={s} strokeWidth="3.5" strokeDasharray="5 2" />
          <path d="M26 52 L54 52 L80 26 L48 32 Z" stroke={s} strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="78" y1="22" x2="94" y2="52" stroke={c} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M74 20 L86 18 M48 32 L45 24 M39 24 L52 24" stroke={s} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'commuter':
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <circle cx="28" cy="52" r="18" stroke={s} strokeWidth="2.5" />
          <circle cx="92" cy="52" r="18" stroke={s} strokeWidth="2.5" />
          {/* Fenders & rear rack */}
          <path d="M12 44 A20 20 0 0 1 44 40" stroke={c} strokeWidth="2" fill="none" />
          <path d="M14 32 L40 32 L28 52" stroke={c} strokeWidth="2" strokeLinejoin="round" />
          <path d="M28 52 L54 52 L82 32 L46 28 Z" stroke={s} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M92 52 L80 20 L70 18 M46 28 L44 19 M38 19 L50 19" stroke={s} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'cargo':
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="54" r="16" stroke={s} strokeWidth="2.8" />
          <circle cx="98" cy="58" r="12" stroke={s} strokeWidth="2.8" />
          <path d="M24 54 L48 54 L42 32 L24 54" stroke={s} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Front cargo box */}
          <path d="M48 54 L86 54 L90 34 L56 34 Z" fill={c} fillOpacity="0.25" stroke={c} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M86 54 L98 58 M42 32 L42 20 M36 20 L48 20 M52 34 L56 18 L48 18" stroke={s} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'kids':
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <circle cx="36" cy="56" r="14" stroke={s} strokeWidth="2.5" />
          <circle cx="84" cy="56" r="14" stroke={s} strokeWidth="2.5" />
          <path d="M36 56 L58 56 L76 38 L48 38 Z" stroke={s} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M84 56 L74 30 L68 28 M48 38 L46 30 M40 30 L52 30" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'ebike':
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <circle cx="28" cy="52" r="18" stroke={s} strokeWidth="2.8" />
          <circle cx="92" cy="52" r="18" stroke={s} strokeWidth="2.8" />
          <path d="M28 52 L54 52 L82 28 L46 28 Z" stroke={s} strokeWidth="2.5" strokeLinejoin="round" />
          {/* Thick battery down tube & mid-drive motor */}
          <line x1="56" y1="50" x2="82" y2="28" stroke={c} strokeWidth="7" strokeLinecap="round" />
          <circle cx="54" cy="52" r="6" fill={c} stroke={s} strokeWidth="2" />
          <path d="M92 52 L80 20 L72 20 M46 28 L44 19 M38 19 L50 19" stroke={s} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}

import type { ReactNode } from 'react';

export function HeadBadge({
  children,
  compact = false,
}: {
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <span
      className={`relative inline-flex items-center justify-center border-2 border-ink bg-surface text-ink shadow-[2px_2px_0_var(--ink)] ${
        compact ? 'px-3.5 py-1.5 rounded-b-xl rounded-t-sm' : 'px-4 py-2 rounded-b-2xl rounded-t-sm'
      }`}
    >
      {/* Top copper brazed stripe */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary"
      />
      {/* Corner rivets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-2 h-1.5 w-1.5 rounded-full border border-ink bg-copper-bright"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 top-2 h-1.5 w-1.5 rounded-full border border-ink bg-copper-bright"
      />
      <span
        className={`relative block text-center font-display tracking-wide leading-[1.05] text-balance ${
          compact
            ? 'max-w-[16rem] text-base sm:max-w-[20rem] sm:text-lg'
            : 'max-w-[14rem] text-lg sm:max-w-[20rem] sm:text-xl'
        }`}
      >
        {children}
      </span>
    </span>
  );
}

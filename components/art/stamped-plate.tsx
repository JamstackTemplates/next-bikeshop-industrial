import type { ReactNode } from 'react';

export function StampedPlate({
  children,
  className = '',
  accent = false,
}: {
  children: ReactNode;
  className?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`relative border-2 border-ink bg-brushed-steel p-6 shadow-[4px_4px_0_var(--ink)] ${
        accent ? 'border-t-4 border-t-primary' : ''
      } ${className}`}
    >
      {/* Four corner rivets */}
      <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-2 w-2 rounded-full border border-ink bg-steel" />
      <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-2 w-2 rounded-full border border-ink bg-steel" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-2 w-2 rounded-full border border-ink bg-steel" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-2 w-2 rounded-full border border-ink bg-steel" />
      <div className="relative">{children}</div>
    </div>
  );
}

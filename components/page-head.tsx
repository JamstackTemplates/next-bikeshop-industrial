import type { ReactNode } from 'react';
import { ChainRule } from './art/chain-rule';
import { GhostWheel } from './art/backdrops';
import { ChainringMotif } from './art/chainring-motif';

export function PageHead({
  eyebrow,
  title,
  children,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <header className="relative overflow-hidden bg-bg">
      <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
        <div className="bg-drafting fade-right absolute inset-0" />
        <GhostWheel className="absolute -right-40 top-1/2 hidden h-[30rem] w-[30rem] -translate-y-1/2 text-ink opacity-[0.06] md:block lg:right-[8%]" />
        <div className="absolute -right-24 -top-12 h-64 w-64 opacity-25 sm:-right-16 sm:h-80 sm:w-80">
          <ChainringMotif className="h-full w-full" />
        </div>
      </div>
      <div className="wrap relative pb-8 pt-12 sm:pb-10 sm:pt-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1
          id={id}
          className="mt-2.5 max-w-[16ch] font-display text-[clamp(2.8rem,7vw,5rem)] uppercase tracking-wide text-ink"
        >
          {title}
        </h1>
        {children ? (
          <div className="mt-4 max-w-(--measure) text-base text-muted sm:text-lg">
            {children}
          </div>
        ) : null}
      </div>
      <ChainRule />
    </header>
  );
}

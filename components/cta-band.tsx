import type { ReactNode } from 'react';
import { ChainringMotif } from './art/chainring-motif';
import { SectionEdge } from './art/section-edge';
import { SiteLink } from './site-link';

export function CtaBand({
  heading,
  body,
  actionLabel,
  actionHref = '/contact/',
}: {
  heading: ReactNode;
  body: ReactNode;
  actionLabel: ReactNode;
  actionHref?: string;
}) {
  return (
    <section className="bg-copper-sheet relative bg-primary text-on-primary">
      <SectionEdge shape="teeth" side="top" fill="var(--primary)" />
      <div aria-hidden="true" className="deco pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-24 -right-20 h-72 w-72 opacity-15 sm:h-96 sm:w-96">
          <ChainringMotif className="h-full w-full" />
        </div>
        <div className="absolute -left-16 -top-20 hidden h-56 w-56 opacity-10 md:block">
          <ChainringMotif className="h-full w-full" />
        </div>
      </div>
      <div className="wrap relative flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center md:py-16">
        <div className="max-w-xl">
          <h2 className="font-display text-[clamp(2.3rem,5.5vw,3.8rem)] uppercase tracking-wide text-on-primary">
            {heading}
          </h2>
          <p className="mt-3 text-base text-on-primary/90 sm:text-lg">
            {body}
          </p>
        </div>
        <SiteLink href={actionHref} className="button-on-copper shrink-0">
          {actionLabel}
        </SiteLink>
      </div>
    </section>
  );
}

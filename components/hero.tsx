import type { ReactNode } from 'react';
import { business, hasOpeningHours } from '../content/business';
import { asset } from '../lib/paths';
import { GhostWheel } from './art/backdrops';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

/**
 * Splits a plain-string headline into sentences so the last sentence gets copper styling on its own line.
 * - 1 sentence: all ink
 * - 2+ sentences: leading sentences in ink, last sentence in copper
 */
function splitHeadline(text: string): { lead: string; accent: string } {
  const trimmed = text.trim();
  const sentences = trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
  if (sentences.length <= 1) {
    return { lead: trimmed, accent: '' };
  }
  return {
    lead: sentences.slice(0, -1).join(' '),
    accent: sentences[sentences.length - 1],
  };
}

function HeroArtwork({ className }: { className: string }) {
  const lightSrc = asset('/images/hero-workshop-light.jpg');
  const darkSrc = asset('/images/hero-workshop-dark.jpg');
  return (
    <>
      <img
        src={lightSrc}
        alt=""
        aria-hidden="true"
        width={1200}
        height={900}
        fetchPriority="high"
        decoding="async"
        className={`hero-art-light ${className}`}
      />
      <img
        src={darkSrc}
        alt=""
        aria-hidden="true"
        width={1200}
        height={900}
        fetchPriority="high"
        decoding="async"
        className={`hero-art-dark ${className}`}
      />
    </>
  );
}

function HeroSection({ children }: { children: ReactNode }) {
  const showHours = hasOpeningHours(business.hours);
  return (
    <section className="relative overflow-hidden bg-bg">
      {/* Backdrop: drafting-table grid fading out toward the artwork, and a ghost wheel under the headline */}
      <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
        <div className="bg-drafting fade-right absolute inset-0" />
        <GhostWheel className="absolute -bottom-56 -left-40 h-[34rem] w-[34rem] text-ink opacity-[0.07] sm:-bottom-64 sm:h-[40rem] sm:w-[40rem]" />
      </div>

      {/* Mobile-only cropped band of the work-stand illustration focusing on the frame & tag */}
      <div className="relative h-[220px] w-full overflow-hidden border-b-2 border-ink bg-bg lg:hidden">
        <HeroArtwork className="h-full w-full object-cover object-[56%_46%]" />
      </div>

      <div className="wrap relative grid items-center gap-8 pb-12 pt-8 sm:pb-16 sm:pt-12 lg:grid-cols-12 lg:gap-8 lg:py-0">
        {/* Left copy column */}
        <div className="relative z-10 flex flex-col items-start lg:col-span-6 lg:py-16">
          {children}

          {/* Lead-time tag chip & live open-now stamp */}
          <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-line pt-5">
            <div className="service-tag-clip inline-flex items-center gap-2.5 border-2 border-ink bg-tag px-4 py-2 text-tag-ink shadow-[3px_3px_0_var(--ink)]">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-ink bg-primary" />
              <span className="font-mono text-xs font-semibold sm:text-sm">
                Next free stand: about {business.leadTimeDays} {business.leadTimeDays === 1 ? 'day' : 'days'}
              </span>
            </div>
            {showHours ? <OpenBadge hours={business.hours} /> : null}
          </div>
        </div>

        {/* Desktop right artwork column — fills cleanly to right edge */}
        <div className="relative hidden lg:col-span-6 lg:flex lg:-mr-[max(1rem,calc((100vw-76rem)/2))] lg:self-stretch lg:items-center lg:border-l-2 lg:border-ink lg:bg-bg">
          <HeroArtwork className="h-full w-full object-cover object-center" />
        </div>
      </div>
    </section>
  );
}

function Heading({ children }: { children: string }) {
  const { lead, accent } = splitHeadline(children);
  return (
    <h1 className="font-display text-[clamp(2.75rem,6.4vw,5.75rem)] uppercase leading-[0.95] tracking-wide text-ink">
      <span className="block">{lead}</span>
      {accent ? (
        <span className="block text-primary dark:text-copper-bright">{accent}</span>
      ) : null}
    </h1>
  );
}

function Introduction({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-muted sm:text-lg">
      {children}
    </p>
  );
}

function Actions({ children }: { children: ReactNode }) {
  return (
    <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
      {children}
    </div>
  );
}

function PrimaryAction({ children }: { children: ReactNode }) {
  return (
    <SiteLink href="/contact/" className="button w-full sm:w-auto">
      {children}
    </SiteLink>
  );
}

function SecondaryAction({ children }: { children: ReactNode }) {
  return (
    <SiteLink href="/tune-ups/" className="button-ghost w-full sm:w-auto">
      {children}
    </SiteLink>
  );
}

export const Hero = Object.assign(HeroSection, {
  Heading,
  Introduction,
  Actions,
  PrimaryAction,
  SecondaryAction,
});

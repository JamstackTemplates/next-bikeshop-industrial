import type { Metadata } from 'next';
import { CircuitTraces, GhostWheel, ShadowBoard, TreadTrack } from '../components/art/backdrops';
import { ChainRule } from '../components/art/chain-rule';
import { EbikeCutaway } from '../components/art/ebike-cutaway';
import { SectionEdge } from '../components/art/section-edge';
import { PinIcon } from '../components/art/workshop-icons';
import { CtaBand } from '../components/cta-band';
import { Hero } from '../components/hero';
import { LacingWheelComparator } from '../components/lacing-wheel-comparator';
import { OpenBadge } from '../components/open-badge';
import { ServiceTagRail } from '../components/service-tag-rail';
import { SiteLink } from '../components/site-link';
import { business, formatAddressLine, hasAddress, hasOpeningHours, headline } from '../content/business';
import { absoluteUrl } from '../lib/paths';
import { site } from '../lib/site';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  alternates: { canonical: absoluteUrl('/') },
};

const SHOP_STEPS = [
  {
    number: '01',
    title: 'Enquire',
    detail: 'Tell us what your bike is doing and which days suit you. We reply to confirm a drop-off slot and price.',
  },
  {
    number: '02',
    title: 'Drop off',
    detail: 'Roll it through the door. We check the bike over with you at the stand and tie a service tag to the bars.',
  },
  {
    number: '03',
    title: 'On the stand',
    detail: 'Every bolt, cable, wheel and brake is worked through to spec. If a worn part needs replacing, we call before fitting it.',
  },
  {
    number: '04',
    title: 'Test ride and pick up',
    detail: 'We ride every bike under load before it leaves the stand, then message you when it is ready to roll home.',
  },
] as const;

export default function HomePage() {
  const showAddress = hasAddress(business.address);
  const showHours = hasOpeningHours(business.hours);
  const addressLine = formatAddressLine(business.address);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />

      {/* 1. Hero — concrete background, asymmetric split with work-stand scene */}
      <Hero>
        <Hero.Heading>{headline}</Hero.Heading>
        <Hero.Introduction>
          Fixed-price tune-ups, honest repair quotes and proper e-bike servicing from a workshop that test-rides every bike before it goes home.
        </Hero.Introduction>
        <Hero.Actions>
          <Hero.PrimaryAction>Send a workshop enquiry</Hero.PrimaryAction>
          <Hero.SecondaryAction>Compare tune-ups</Hero.SecondaryAction>
        </Hero.Actions>
      </Hero>

      {/* 2. Pick your tune-up — full-bleed pegboard band with handlebar rail & hanging service tags */}
      <section aria-labelledby="pick-tune-up-heading" className="relative bg-pegboard py-16 sm:py-20">
        <SectionEdge shape="teeth" side="top" fill="var(--surface-raised)" />
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0 hidden overflow-hidden xl:block">
          <ShadowBoard className="absolute -left-6 top-12 h-[24rem] w-auto" />
          <ShadowBoard className="absolute -right-6 bottom-8 h-[22rem] w-auto -scale-x-100" />
        </div>
        <div className="wrap relative">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
            <div>
              <p className="eyebrow">Fixed-price servicing</p>
              <h2
                id="pick-tune-up-heading"
                className="mt-2 font-display text-[clamp(2.2rem,5vw,3.5rem)] uppercase tracking-wide text-ink"
              >
                Pick your tune-up
              </h2>
            </div>
            <SiteLink href="/tune-ups/" className="text-link text-sm">
              Compare every package in detail
            </SiteLink>
          </div>
          <ServiceTagRail />
        </div>
        <SectionEdge shape="ruler" side="bottom" fill="var(--surface-raised)" />
      </section>

      {/* 3. What's in the tune — plain concrete background, signature Lacing Wheel comparator */}
      <section aria-labelledby="whats-in-tune-heading" className="relative bg-bg pb-20 pt-20 sm:pb-24 sm:pt-24">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-drafting fade-radial absolute inset-0" />
        </div>
        <div className="wrap relative">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Signature workshop comparator</p>
            <h2
              id="whats-in-tune-heading"
              className="mt-2 font-display text-[clamp(2.2rem,5vw,3.5rem)] uppercase tracking-wide text-ink"
            >
              What’s in the tune
            </h2>
            <p className="mt-3 text-base text-muted">
              Each spoke represents a workshop check. Pick a service tag to tension the spokes included in that package.
            </p>
          </div>
          <LacingWheelComparator mode="compact" />
        </div>
      </section>

      {/* 4. E-bikes welcome on the stand — full-bleed dark steel band in both modes */}
      <section aria-labelledby="ebikes-stand-heading" className="relative bg-dark-steel py-16 sm:py-20">
        <SectionEdge shape="rollers" side="top" fill="var(--board-bg)" />
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-board-grid fade-radial absolute inset-0" />
          <CircuitTraces className="absolute inset-0 h-full w-full opacity-[0.22]" />
        </div>
        <div className="wrap relative">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-copper-bright">
                Pedal-assist &amp; cargo ready
              </p>
              <h2
                id="ebikes-stand-heading"
                className="mt-2 font-display text-[clamp(2.3rem,5.2vw,3.8rem)] uppercase tracking-wide text-board-ink"
              >
                E-bikes welcome on the stand
              </h2>
              <div className="mt-6">
                <EbikeCutaway onDark className="h-auto w-full" />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <ol className="space-y-5">
                <li className="flex items-start gap-4 border-b border-board-line pb-5">
                  <span className="font-mono text-3xl font-bold leading-none text-copper-bright">01</span>
                  <div>
                    <h3 className="font-display text-2xl tracking-wide text-board-ink">Heavy-duty stands</h3>
                    <p className="mt-1 text-sm text-board-muted">
                      Rated for step-through commuters, fat-tire cruisers and long-tail cargo frames without stressing carbon or alloy tubes.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4 border-b border-board-line pb-5">
                  <span className="font-mono text-3xl font-bold leading-none text-copper-bright">02</span>
                  <div>
                    <h3 className="font-display text-2xl tracking-wide text-board-ink">Mechanical &amp; electrical</h3>
                    <p className="mt-1 text-sm text-board-muted">
                      Higher torque eats brake pads and chains faster. We inspect connectors, error logs and drivetrain wear together.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="font-mono text-3xl font-bold leading-none text-copper-bright">03</span>
                  <div>
                    <h3 className="font-display text-2xl tracking-wide text-board-ink">Honest limits upfront</h3>
                    <p className="mt-1 text-sm text-board-muted">
                      We never open sealed battery packs or defeat speed limiters, and we tell you clearly if a motor brand locks diagnostics.
                    </p>
                  </div>
                </li>
              </ol>

              <SiteLink
                href="/e-bikes/"
                className="inline-flex min-h-11 items-center gap-2 border-2 border-copper-bright bg-transparent px-5 py-2.5 font-sans text-sm font-bold text-board-ink no-underline transition-colors hover:bg-copper-bright hover:text-[#1D1B19]"
              >
                See how e-bike servicing works
              </SiteLink>
            </div>
          </div>
        </div>
        <SectionEdge shape="tread" side="bottom" fill="var(--board-bg)" />
      </section>

      {/* 5. How a bike moves through the shop — brushed-steel surface with chain-link timeline */}
      <section aria-labelledby="how-shop-works-heading" className="relative overflow-hidden bg-brushed-steel pb-16 pt-20 sm:pb-20 sm:pt-24">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
          <GhostWheel className="absolute -right-32 -top-24 h-[28rem] w-[28rem] text-ink opacity-[0.06]" />
        </div>
        <div className="wrap relative">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Four steps from enquiry to quiet ride</p>
            <h2
              id="how-shop-works-heading"
              className="mt-2 font-display text-[clamp(2.2rem,5vw,3.5rem)] uppercase tracking-wide text-ink"
            >
              How a bike moves through the shop
            </h2>
          </div>

          <div className="relative">
            {/* Horizontal roller chain linking the steps on desktop */}
            <div
              aria-hidden="true"
              className="chain-track pointer-events-none absolute left-8 right-8 top-6 hidden h-4 lg:block"
            />
            {/* Vertical roller chain on mobile */}
            <div
              aria-hidden="true"
              className="chain-track-v pointer-events-none absolute bottom-8 left-6 top-8 w-4 lg:hidden"
            />

            <ol className="grid gap-8 lg:grid-cols-4 lg:gap-6">
              {SHOP_STEPS.map((step, idx) => (
                <li key={step.number} className="relative flex gap-5 lg:flex-col lg:gap-4">
                  {/* Enlarged chain-link medallion */}
                  <div
                    className={`relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-ink font-mono text-lg font-bold shadow-[3px_3px_0_var(--ink)] ${
                      idx === 2
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface text-ink'
                    }`}
                  >
                    {step.number}
                  </div>
                  <div className="pt-1 lg:pt-0">
                    <h3 className="font-display text-2xl tracking-wide text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ChainRule />

      {/* 6. Workshop board — dark slate chalk board + pegboard Find us panel */}
      <section aria-labelledby="workshop-board-heading" className="relative overflow-hidden bg-bg pb-20 pt-16 sm:pb-24 sm:pt-20">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
          <div className="bg-slab absolute inset-0" />
          <TreadTrack className="absolute left-[-10%] top-[58%] w-[120%] -rotate-[5deg] text-ink opacity-[0.07]" />
          <TreadTrack className="absolute left-[-10%] top-[30%] w-[120%] rotate-[3deg] text-ink opacity-[0.05]" />
        </div>
        <div className="wrap relative">
          <div className="mb-8">
            <p className="eyebrow">Stand availability &amp; shop bench</p>
            <h2
              id="workshop-board-heading"
              className="mt-2 font-display text-[clamp(2.2rem,5vw,3.5rem)] uppercase tracking-wide text-ink"
            >
              Workshop board
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Dark slate lead-time & hours board */}
            <div className="border-2 border-ink bg-slate-board p-6 shadow-[6px_6px_0_var(--line)] sm:p-8 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-board-muted">
                Chalkboard · stand queue
              </p>
              <p className="mt-4 font-mono text-3xl font-bold text-board-ink sm:text-4xl">
                About {business.leadTimeDays} {business.leadTimeDays === 1 ? 'day' : 'days'}
              </p>
              <p className="mt-2 text-sm text-board-muted">
                Current wait for the next free repair stand slot. Quick flats and safety checks can often squeeze in sooner.
              </p>

              {showHours ? (
                <div className="mt-6 border-t border-board-line pt-6">
                  <OpenBadge hours={business.hours} onDark showTodayLine />
                </div>
              ) : null}
            </div>

            {/* Pegboard Find us panel */}
            <div className="border-2 border-ink bg-pegboard p-6 shadow-[6px_6px_0_var(--line)] sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <PinIcon className="h-5 w-5 text-primary dark:text-copper-bright" />
                <h3 className="font-display text-3xl uppercase tracking-wide text-ink">
                  Find us
                </h3>
              </div>

              <div className="mt-4 space-y-3 text-base text-ink">
                {showAddress ? (
                  <p className="font-medium">{addressLine}</p>
                ) : null}
                {business.locationNote.trim() ? (
                  <p className="text-muted">{business.locationNote}</p>
                ) : null}
                <p className="font-mono text-sm">
                  <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </p>
                {business.phone.trim() ? (
                  <p className="font-mono text-sm">
                    <a className="text-link" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>
                      {business.phone}
                    </a>
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-line pt-5">
                <SiteLink href="/workshop/" className="text-link text-sm">
                  À la carte repair board &amp; weekly hours
                </SiteLink>
                <SiteLink href="/contact/" className="text-link text-sm">
                  Send a workshop enquiry
                </SiteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Closing copper CTA band */}
      <CtaBand
        heading="Tell us what it’s doing."
        body="Creaking bottom bracket, spongy brakes, or an e-bike throwing an error code — send a note and we will reply to confirm a drop-off slot and price."
        actionLabel="Send a workshop enquiry"
      />
    </>
  );
}

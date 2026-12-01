import type { Metadata } from 'next';
import { GhostWheel, ShadowBoard } from '../../components/art/backdrops';
import { ChainRule } from '../../components/art/chain-rule';
import { SectionEdge } from '../../components/art/section-edge';
import { CtaBand } from '../../components/cta-band';
import { LacingWheelComparator } from '../../components/lacing-wheel-comparator';
import { PageHead } from '../../components/page-head';
import { ServiceTagCard } from '../../components/service-tag-rail';
import { checklistItems, packages } from '../../content/packages';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Tune-ups',
  description: 'Compare fixed-price tune-up packages side by side, see every check on the service sheet, and learn how parts quotes work.',
  alternates: { canonical: absoluteUrl('/tune-ups/') },
};

const FAQ_ITEMS = [
  {
    question: 'How long will my bike be on the stand?',
    answer: 'Turnaround depends on the package and current stand queue. We give you a clear target pickup day when we reply to your enquiry, and message you as soon as the test ride is done.',
  },
  {
    question: 'What if you find something else wrong once it is on the stand?',
    answer: 'Nothing extra goes on the bill without your say-so. We note any worn chain, pads, cables or bearings on your job ticket and call or email with a quote before fitting parts.',
  },
  {
    question: 'Do I need an appointment before bringing my bike in?',
    answer: 'Sending an enquiry first lets us line up a stand slot and keep your bike off the floor. For a quick flat tire or safety check, drop by during open hours and we will fit you in when a stand opens.',
  },
] as const;

export default function TuneUpsPage() {
  const checklistMap = new Map(checklistItems.map((item) => [item.id, item.label]));

  return (
    <>
      <PageHead eyebrow="Fixed-price servicing" title="Tune-up packages">
        <p>
          Every package starts with a torque check and finishes with a workshop test ride. Compare the four service tags below or tension the wheel to see every line item.
        </p>
      </PageHead>

      {/* Four service tags in full detail */}
      <section aria-labelledby="all-packages-heading" className="relative bg-pegboard pb-20 pt-14 sm:pb-24 sm:pt-18">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0 hidden overflow-hidden xl:block">
          <ShadowBoard className="absolute -left-6 top-16 h-[24rem] w-auto" />
          <ShadowBoard className="absolute -right-6 bottom-10 h-[22rem] w-auto -scale-x-100" />
        </div>
        <div className="wrap relative">
          <h2 id="all-packages-heading" className="sr-only">
            All tune-up packages
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg, idx) => (
              <div key={pkg.id} className={idx % 2 === 1 ? 'lg:mt-6' : ''}>
                <ServiceTagCard pkg={pkg} index={idx} detailed checklistMap={checklistMap} />
              </div>
            ))}
          </div>
        </div>
        <SectionEdge shape="teeth" side="bottom" fill="var(--surface-raised)" />
      </section>

      {/* Full Lacing Wheel comparator + complete printed service sheet */}
      <section aria-labelledby="service-sheet-heading" className="relative bg-bg pb-20 pt-20 sm:pb-24 sm:pt-24">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-drafting fade-radial absolute inset-0" />
        </div>
        <div className="wrap relative">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Side-by-side service sheet</p>
            <h2
              id="service-sheet-heading"
              className="mt-2 font-display text-[clamp(2.2rem,5vw,3.5rem)] uppercase tracking-wide text-ink"
            >
              Tension the wheel, check the sheet
            </h2>
          </div>
          <LacingWheelComparator mode="full" />
        </div>
      </section>

      {/* Carbon-copy job ticket: Parts are extra, and we ask first */}
      <section aria-labelledby="parts-policy-heading" className="relative bg-brushed-steel py-16 sm:py-20">
        <SectionEdge shape="ruler" side="top" fill="var(--surface)" />
        <div className="wrap">
          <div className="mx-auto max-w-3xl -rotate-[0.6deg] drop-shadow-[6px_6px_0_var(--line)] motion-reduce:rotate-0">
          <div className="job-ticket edge-perforated px-6 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-current pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em]">
                Workshop Job Ticket · Carbon Copy
              </span>
              <span className="font-mono text-sm font-bold">
                No. 07
              </span>
            </div>

            <h2
              id="parts-policy-heading"
              className="mt-5 font-display text-[clamp(2rem,4.5vw,3rem)] uppercase tracking-wide"
            >
              Parts are extra, and we ask first
            </h2>

            <div className="mt-4 space-y-3 text-base leading-relaxed">
              <p>
                Tune-up prices cover skilled workshop labor, degreasing, lubrication and test riding. Replacement consumables — chains, brake pads, tires, tubes, cables and bearings — are priced separately only when your bike actually needs them.
              </p>
              <p>
                Before we fit any replacement part, we inspect the bike on the stand, write up a clear quote and get your go-ahead. No surprise totals at pickup, and no payment is taken online.
              </p>
            </div>
          </div>
          </div>
        </div>
        <SectionEdge shape="ruler" side="bottom" fill="var(--surface)" />
      </section>

      {/* Short FAQ separated by chain-link rules */}
      <section aria-labelledby="tune-ups-faq-heading" className="relative overflow-hidden bg-bg pb-20 pt-20 sm:pb-24 sm:pt-24">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
          <GhostWheel className="absolute -left-48 top-10 h-[32rem] w-[32rem] text-ink opacity-[0.06]" />
        </div>
        <div className="wrap relative max-w-3xl">
          <p className="eyebrow">Before you roll in</p>
          <h2
            id="tune-ups-faq-heading"
            className="mt-2 font-display text-[clamp(2.2rem,5vw,3.4rem)] uppercase tracking-wide text-ink"
          >
            Common tune-up questions
          </h2>

          <div className="mt-8 space-y-2">
            {FAQ_ITEMS.map((item, idx) => (
              <div key={item.question}>
                {idx > 0 ? <ChainRule className="my-2" /> : null}
                <details className="group py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl tracking-wide text-ink">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xl text-primary transition-transform group-open:rotate-45 dark:text-copper-bright"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready for a quiet drivetrain?"
        body="Tell us which package you have in mind and what your bike is doing. We will reply to confirm a drop-off slot and price."
        actionLabel="Send a workshop enquiry"
      />
    </>
  );
}

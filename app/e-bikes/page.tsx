import type { Metadata } from 'next';
import { CircuitTraces, ShadowBoard } from '../../components/art/backdrops';
import { ChargeGaugeSegment } from '../../components/art/charge-gauge';
import { SectionEdge } from '../../components/art/section-edge';
import { StampedPlate } from '../../components/art/stamped-plate';
import { CtaBand } from '../../components/cta-band';
import { EbikeExplorer, type EbikePartInfo } from '../../components/ebike-explorer';
import { PageHead } from '../../components/page-head';
import {
  checklistItems,
  formatTurnaround,
  formatUsd,
  getPackageById,
} from '../../content/packages';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'E-bikes',
  description: 'How e-bike servicing works on our heavy-duty stands, what is included in the E-bike Service, battery care tips, and our safety limits.',
  alternates: { canonical: absoluteUrl('/e-bikes/') },
};

const EBIKE_PARTS: readonly EbikePartInfo[] = [
  {
    id: 'motor',
    number: 1,
    title: 'Mid-drive motor',
    description: 'We check mounting bolts to torque spec, inspect external seals and pull error logs where the motor maker supports workshop diagnostics.',
  },
  {
    id: 'battery',
    number: 2,
    title: 'Down-tube battery',
    description: 'We clean and inspect dock contacts, check latch alignment and verify charge health without ever opening the sealed pack.',
  },
  {
    id: 'display',
    number: 3,
    title: 'Bar display',
    description: 'We inspect handlebar mounts, control buttons, wiring routing and assist-level switches for moisture or pinched leads.',
  },
  {
    id: 'torque-sensor',
    number: 4,
    title: 'Torque sensor',
    description: 'Rough or surging assist often comes from dirty speed magnets or miscalibrated bottom-bracket sensors. We clean, align and test under load.',
  },
  {
    id: 'brakes',
    number: 5,
    title: 'Hydraulic disc brakes',
    description: 'Heavier e-bikes work brake pads and rotors hard. We measure pad thickness, true rubbing rotors and check lever feel.',
  },
  {
    id: 'drivetrain',
    number: 6,
    title: 'Chain and cassette',
    description: 'Motor torque stretches chains faster than acoustic riding. Catching chain wear early saves your cassette and chainring.',
  },
];

const EBIKE_CLASSES = [
  {
    numeral: '1',
    title: 'Class 1 · Pedal-assist',
    spec: 'Assist up to 20 mph · No throttle',
    detail: 'Motor engages only while you pedal. Welcome on most multi-use paths and trail networks where e-bikes are permitted.',
  },
  {
    numeral: '2',
    title: 'Class 2 · Throttle-equipped',
    spec: 'Assist up to 20 mph · Throttle',
    detail: 'Includes a handlebar throttle alongside pedal-assist. We inspect throttle return springs, brake cut-off switches and cabling.',
  },
  {
    numeral: '3',
    title: 'Class 3 · Speed pedelec',
    spec: 'Assist up to 28 mph · Pedal-assist',
    detail: 'Built for faster commuting. Higher speeds demand sharp hydraulic brakes, true wheels and regular bolt-torque checks.',
  },
] as const;

const BATTERY_TIPS = [
  {
    level: 5,
    title: 'Keep daily charge between 20% and 80%',
    detail: 'Top up to 100% right before a long ride, but avoid leaving the pack sitting completely full or empty for days.',
  },
  {
    level: 4,
    title: 'Store indoors at room temperature',
    detail: 'Extreme garage heat and winter frost shorten cell life. Bring the battery inside when temperatures swing.',
  },
  {
    level: 3,
    title: 'Let a cold battery warm up before charging',
    detail: 'After a freezing commute, wait an hour indoors before plugging the charger in.',
  },
  {
    level: 2,
    title: 'Use only the charger made for your pack',
    detail: 'Mismatched voltage or off-brand bricks stress the battery management system and risk heat damage.',
  },
  {
    level: 1,
    title: 'Keep dock terminals clean and dry',
    detail: 'Wipe road grit off the mount with a dry cloth and keep pressure washers far away from battery seals.',
  },
] as const;

export default function EbikesPage() {
  const ebikePkg = getPackageById('ebike-service');
  const checklistMap = new Map(checklistItems.map((item) => [item.id, item.label]));

  return (
    <>
      <PageHead eyebrow="Pedal-assist & cargo servicing" title="E-bike servicing, explained">
        <p>
          An e-bike is a bicycle carrying extra weight, torque and wiring. Our stands, torque wrenches and checklists are set up for both the mechanical wear and the electrical checks.
        </p>
      </PageHead>

      {/* E-bike cutaway explorer */}
      <section aria-labelledby="cutaway-heading" className="relative bg-bg pb-20 pt-14 sm:pb-24 sm:pt-18">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-drafting fade-radial absolute inset-0" />
        </div>
        <div className="wrap relative">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Six points we inspect</p>
            <h2
              id="cutaway-heading"
              className="mt-2 font-display text-[clamp(2.2rem,5vw,3.4rem)] uppercase tracking-wide text-ink"
            >
              Inside an e-bike service
            </h2>
          </div>
          <EbikeExplorer parts={EBIKE_PARTS} />
        </div>
      </section>

      {/* E-bike Service package spec plate (live from content/packages.ts) */}
      <section aria-labelledby="spec-plate-heading" className="relative bg-pegboard py-16 sm:py-20">
        <SectionEdge shape="rollers" side="top" fill="var(--surface-raised)" />
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
          <ShadowBoard className="absolute left-[3%] top-1/2 h-[24rem] w-auto -translate-y-1/2 xl:left-[6%]" />
          <ShadowBoard className="absolute right-[3%] top-1/2 h-[22rem] w-auto -translate-y-1/2 -scale-x-100 xl:right-[6%]" />
        </div>
        <div className="wrap relative max-w-4xl">
          <StampedPlate accent>
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-ink pb-4">
              <div>
                <p className="eyebrow">Workshop specification plate</p>
                <h2
                  id="spec-plate-heading"
                  className="mt-1 font-display text-[clamp(2.2rem,5vw,3.4rem)] uppercase tracking-wide text-ink"
                >
                  {ebikePkg.name}
                </h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-3xl font-bold text-primary dark:text-copper-bright">
                  {formatUsd(ebikePkg.priceUsd)}
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  Turnaround: {formatTurnaround(ebikePkg.turnaroundDays)}
                </p>
              </div>
            </div>

            <p className="mt-4 text-base text-muted">{ebikePkg.summary}</p>
            {!ebikePkg.available ? (
              <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Not taking bookings right now
              </p>
            ) : null}

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {ebikePkg.includes.map((id) => (
                <li key={id} className="flex items-start gap-2.5 text-sm text-ink">
                  <span aria-hidden="true" className="font-mono font-bold text-primary dark:text-copper-bright">✓</span>
                  <span>{checklistMap.get(id) ?? id}</span>
                </li>
              ))}
            </ul>
          </StampedPlate>
        </div>
        <SectionEdge shape="teeth" side="bottom" fill="var(--surface-raised)" />
      </section>

      {/* Three classes, one stand */}
      <section aria-labelledby="three-classes-heading" className="relative overflow-hidden bg-bg pb-20 pt-24 sm:pb-24 sm:pt-28">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
          <CircuitTraces padFill="var(--bg)" className="absolute inset-0 h-full w-full opacity-[0.16]" />
        </div>
        <div className="wrap relative">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Street-legal pedal-assist</p>
            <h2
              id="three-classes-heading"
              className="mt-2 font-display text-[clamp(2.2rem,5vw,3.4rem)] uppercase tracking-wide text-ink"
            >
              Three classes, one stand
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {EBIKE_CLASSES.map((cls) => (
              <StampedPlate key={cls.numeral}>
                <span className="font-display text-6xl leading-none text-primary dark:text-copper-bright">
                  {cls.numeral}
                </span>
                <h3 className="mt-3 font-display text-2xl tracking-wide text-ink">
                  {cls.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                  {cls.spec}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {cls.detail}
                </p>
              </StampedPlate>
            ))}
          </div>
        </div>
      </section>

      {/* Battery care between services — five tips on a charge gauge */}
      <section aria-labelledby="battery-care-heading" className="relative bg-brushed-steel py-16 sm:py-20">
        <SectionEdge shape="tread" side="top" fill="var(--surface)" />
        <div className="wrap max-w-4xl">
          <p className="eyebrow">Five habits for longer pack life</p>
          <h2
            id="battery-care-heading"
            className="mt-2 font-display text-[clamp(2.2rem,5vw,3.4rem)] uppercase tracking-wide text-ink"
          >
            Battery care between services
          </h2>

          <ol className="mt-8 space-y-4">
            {BATTERY_TIPS.map((tip) => (
              <li
                key={tip.title}
                className="flex flex-col gap-4 border-2 border-ink bg-surface p-5 sm:flex-row sm:items-center sm:gap-6"
              >
                <ChargeGaugeSegment level={tip.level} />
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-ink">
                    {tip.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {tip.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we don't do — hazard-striped panel */}
      <div aria-hidden="true" className="hazard-rule" />
      <section aria-labelledby="what-we-dont-do-heading" className="relative overflow-hidden bg-bg pb-20 pt-16 sm:pb-24 sm:pt-20">
        <div aria-hidden="true" className="deco bg-slab pointer-events-none absolute inset-0" />
        <div className="wrap relative max-w-4xl">
          <div className="hazard-frame">
            <div className="bg-surface p-6 sm:p-10">
              <p className="eyebrow">Workshop safety limits</p>
              <h2
                id="what-we-dont-do-heading"
                className="mt-2 font-display text-[clamp(2.2rem,5vw,3.4rem)] uppercase tracking-wide text-ink"
              >
                What we don’t do
              </h2>
              <ul className="mt-5 space-y-3 text-base leading-relaxed text-ink">
                <li className="flex items-start gap-3">
                  <span aria-hidden="true" className="font-mono font-bold text-primary dark:text-copper-bright">×</span>
                  <span>
                    We don’t open, rebuild or re-cell battery packs. Damaged or swollen lithium batteries are a fire hazard and must be replaced with an approved unit.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span aria-hidden="true" className="font-mono font-bold text-primary dark:text-copper-bright">×</span>
                  <span>
                    We don’t remove speed limiters, install derestriction dongles or modify controllers beyond street-legal class limits.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span aria-hidden="true" className="font-mono font-bold text-primary dark:text-copper-bright">×</span>
                  <span>
                    Some motor brands keep diagnostic software dealer-only, so name your motor make and any error code in your enquiry message and we will tell you honestly what we can service.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Name your motor make and tell us what it’s doing."
        body="Send us the bike model, motor brand and any error code on the display. We will reply to confirm a drop-off slot and price."
        actionLabel="Send a workshop enquiry"
      />
    </>
  );
}

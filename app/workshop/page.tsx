import type { Metadata } from 'next';
import { GhostWheel, ShadowBoard, TreadTrack } from '../../components/art/backdrops';
import { BikeSilhouette, type BikeType } from '../../components/art/bike-silhouettes';
import { SectionEdge } from '../../components/art/section-edge';
import {
  BatteryIcon,
  CableCutterIcon,
  ChainToolIcon,
  ClockIcon,
  PinIcon,
  SpokeWrenchIcon,
  TireLeverIcon,
  TorqueWrenchIcon,
} from '../../components/art/workshop-icons';
import { CtaBand } from '../../components/cta-band';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { business, formatAddressLine, hasAddress, hasOpeningHours } from '../../content/business';
import { formatFromUsd, REPAIR_CATEGORIES, repairs, type RepairCategory } from '../../content/repairs';
import { formatHoursRange } from '../../lib/hours';
import { osmSearchUrl } from '../../lib/maps';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Workshop',
  description: 'À la carte repair prices on the pegboard, how a job runs on the stand, the bikes we service, and where to find the workshop.',
  alternates: { canonical: absoluteUrl('/workshop/') },
};

const WORK_ORDER_STEPS = [
  {
    number: '01',
    title: 'Enquire',
    detail: 'Tell us what your bike is doing and when you can drop it off. We reply to confirm a drop-off slot and price range.',
    icon: ClockIcon,
  },
  {
    number: '02',
    title: 'Drop off',
    detail: 'Bring the bike in during open hours. We go over it together on the stand, note any worn parts and tag the bars.',
    icon: TorqueWrenchIcon,
  },
  {
    number: '03',
    title: 'On the stand',
    detail: 'We complete every agreed repair to torque spec and call before fitting any replacement part not already on the ticket.',
    icon: ChainToolIcon,
  },
  {
    number: '04',
    title: 'Test ride and pick up',
    detail: 'Every bike gets a real test ride to verify shifting, braking and silence under load before we message you for pickup.',
    icon: SpokeWrenchIcon,
  },
] as const;

const BIKES_SERVICED: readonly { type: BikeType; label: string }[] = [
  { type: 'road', label: 'Road' },
  { type: 'gravel', label: 'Gravel' },
  { type: 'mountain', label: 'Mountain' },
  { type: 'commuter', label: 'Commuter' },
  { type: 'cargo', label: 'Cargo' },
  { type: 'kids', label: 'Kids' },
  { type: 'ebike', label: 'E-bike' },
];

function CategoryIcon({ category }: { category: RepairCategory }) {
  switch (category) {
    case 'wheels-tires':
      return <TireLeverIcon className="h-5 w-5 text-primary dark:text-copper-bright" />;
    case 'brakes':
      return <CableCutterIcon className="h-5 w-5 text-primary dark:text-copper-bright" />;
    case 'drivetrain':
      return <ChainToolIcon className="h-5 w-5 text-primary dark:text-copper-bright" />;
    case 'e-bike':
      return <BatteryIcon className="h-5 w-5 text-primary dark:text-copper-bright" />;
    case 'suspension':
      return <TorqueWrenchIcon className="h-5 w-5 text-primary dark:text-copper-bright" />;
  }
}

export default function WorkshopPage() {
  const showAddress = hasAddress(business.address);
  const showHours = hasOpeningHours(business.hours);
  const addressLine = formatAddressLine(business.address);

  return (
    <>
      <PageHead eyebrow="À la carte repairs & shop floor" title="The workshop">
        <p>
          Need a single repair instead of a full tune-up? Every common job hangs on the board below with starting labor prices. Parts are quoted before fitting.
        </p>
      </PageHead>

      {/* Repair board — full-bleed pegboard with category columns */}
      <section aria-labelledby="repair-board-heading" className="relative bg-pegboard pb-20 pt-16 sm:pb-24 sm:pt-20">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0 hidden overflow-hidden xl:block">
          <ShadowBoard className="absolute -left-6 top-24 h-[24rem] w-auto" />
          <ShadowBoard className="absolute -right-6 bottom-16 h-[22rem] w-auto -scale-x-100" />
        </div>
        <div className="wrap relative">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">À la carte labor prices</p>
              <h2
                id="repair-board-heading"
                className="mt-2 font-display text-[clamp(2.2rem,5vw,3.5rem)] uppercase tracking-wide text-ink"
              >
                Repair board
              </h2>
            </div>
            <p className="font-mono text-xs text-muted">
              Turned-over tags are temporarily paused.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {REPAIR_CATEGORIES.map((cat) => {
              const items = repairs.filter((r) => r.category === cat.id);
              if (!items.length) return null;
              return (
                <div key={cat.id} className="space-y-4">
                  <div className="flex items-center gap-2.5 border-b-2 border-ink pb-2">
                    <CategoryIcon category={cat.id} />
                    <h3 className="font-display text-2xl uppercase tracking-wide text-ink">
                      {cat.label}
                    </h3>
                  </div>

                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li key={item.id}>
                        {item.available ? (
                          <div className="service-tag-clip relative border-2 border-ink bg-tag px-4 pb-3.5 pt-4 text-tag-ink shadow-[3px_3px_0_rgba(29,27,25,0.3)]">
                            <span
                              aria-hidden="true"
                              className="absolute left-1/2 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-ink bg-surface-raised"
                            />
                            <div className="flex items-baseline justify-between gap-3 pt-1">
                              <span className="font-sans text-sm font-bold text-tag-ink">
                                {item.name}
                              </span>
                              <span className="shrink-0 font-mono text-sm font-bold text-primary">
                                {formatFromUsd(item.priceUsd)}
                              </span>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.72rem] text-tag-muted">
                              {item.unit ? <span>{item.unit}</span> : <span />}
                              {item.note ? <span>{item.note}</span> : null}
                            </div>
                          </div>
                        ) : (
                          /* Unavailable repair tag turned face-down in a darker shade with its note visible */
                          <div className="service-tag-clip relative border-2 border-dashed border-ink bg-tag-dark px-4 pb-3.5 pt-4 text-tag-ink">
                            <span
                              aria-hidden="true"
                              className="absolute left-1/2 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-ink bg-steel"
                            />
                            <div className="flex items-baseline justify-between gap-3 pt-1">
                              <span className="font-sans text-sm font-bold line-through">
                                {item.name}
                              </span>
                              <span className="shrink-0 font-mono text-xs font-semibold uppercase tracking-wider">
                                Paused
                              </span>
                            </div>
                            {item.note ? (
                              <p className="mt-1.5 font-mono text-xs text-tag-ink/90">
                                {item.note}
                              </p>
                            ) : null}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
        <SectionEdge shape="teeth" side="bottom" fill="var(--surface-raised)" />
      </section>

      {/* On the stand — vertical work-order */}
      <section aria-labelledby="on-the-stand-heading" className="relative overflow-hidden bg-bg pb-24 pt-20 sm:pb-28 sm:pt-24">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
          <div className="bg-drafting fade-radial absolute inset-0" />
          <GhostWheel className="absolute -right-40 top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 text-ink opacity-[0.07] lg:block" />
        </div>
        <div className="wrap relative max-w-4xl">
          <p className="eyebrow">Workshop work-order</p>
          <h2
            id="on-the-stand-heading"
            className="mt-2 font-display text-[clamp(2.2rem,5vw,3.5rem)] uppercase tracking-wide text-ink"
          >
            On the stand
          </h2>

          <ol className="mt-8 divide-y-2 divide-line border-y-2 border-ink bg-surface">
            {WORK_ORDER_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li key={step.number} className="grid items-start gap-4 p-6 sm:grid-cols-[5rem_1fr_auto] sm:items-center">
                  <span className="font-mono text-4xl font-bold leading-none text-primary dark:text-copper-bright">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl tracking-wide text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {step.detail}
                    </p>
                  </div>
                  <Icon className="hidden h-7 w-7 text-steel sm:block" />
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* What we work on — bike silhouettes on a steel shelf line */}
      <section aria-labelledby="what-we-work-on-heading" className="relative bg-brushed-steel py-16 sm:py-20">
        <SectionEdge shape="tread" side="top" fill="var(--surface)" />
        <div className="wrap">
          <p className="eyebrow">All frames welcome</p>
          <h2
            id="what-we-work-on-heading"
            className="mt-2 font-display text-[clamp(2.2rem,5vw,3.5rem)] uppercase tracking-wide text-ink"
          >
            What we work on
          </h2>

          <ul className="mt-10 grid grid-cols-2 gap-6 border-b-4 border-ink pb-4 sm:grid-cols-4 lg:grid-cols-7">
            {BIKES_SERVICED.map((bike) => (
              <li key={bike.type} className="flex flex-col items-center text-center">
                <BikeSilhouette type={bike.type} className="h-16 w-24" />
                <span className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                  {bike.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <SectionEdge shape="ruler" side="bottom" fill="var(--surface)" />
      </section>

      {/* Find us — address, weekly hours table, open-now stamp, OpenStreetMap link */}
      <section aria-labelledby="find-us-heading" className="relative overflow-hidden bg-bg pb-20 pt-20 sm:pb-24 sm:pt-24">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
          <div className="bg-slab absolute inset-0" />
          <TreadTrack className="absolute left-[-10%] top-[62%] w-[120%] -rotate-[4deg] text-ink opacity-[0.07]" />
        </div>
        <div className="wrap relative">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <PinIcon className="h-6 w-6 text-primary dark:text-copper-bright" />
                <h2
                  id="find-us-heading"
                  className="font-display text-[clamp(2.2rem,5vw,3.4rem)] uppercase tracking-wide text-ink"
                >
                  Find us
                </h2>
              </div>

              {showAddress ? (
                <p className="text-lg font-medium text-ink">{addressLine}</p>
              ) : null}

              {business.locationNote.trim() ? (
                <p className="max-w-md text-base text-muted">{business.locationNote}</p>
              ) : null}

              <div className="space-y-1.5 pt-2 font-mono text-sm">
                <p>
                  <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </p>
                {business.phone.trim() ? (
                  <p>
                    <a className="text-link" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>
                      {business.phone}
                    </a>
                  </p>
                ) : null}
              </div>

              {showAddress ? (
                <div className="pt-2">
                  <a
                    href={osmSearchUrl(addressLine)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-ghost text-sm"
                  >
                    Open in OpenStreetMap
                  </a>
                </div>
              ) : null}
            </div>

            {showHours ? (
              <div className="border-2 border-ink bg-surface p-6 shadow-[5px_5px_0_var(--line)] lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
                  <h3 className="font-display text-2xl uppercase tracking-wide text-ink">
                    Weekly hours
                  </h3>
                  <OpenBadge hours={business.hours} />
                </div>

                <table className="mt-4 w-full border-collapse font-mono text-sm">
                  <caption className="sr-only">Workshop weekly opening hours</caption>
                  <tbody>
                    {business.hours.map((entry) => (
                      <tr key={entry.day} className="border-b border-line last:border-b-0">
                        <th scope="row" className="py-2 text-left font-medium text-muted">
                          {entry.day}
                        </th>
                        <td className="py-2 text-right font-semibold text-ink">
                          {formatHoursRange(entry)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Need a repair quote?"
        body="Tell us what needs attention and when you can drop the bike off. We will reply to confirm a drop-off slot and price."
        actionLabel="Send a workshop enquiry"
      />
    </>
  );
}

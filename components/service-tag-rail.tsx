import {
  formatTurnaround,
  formatUsd,
  packages,
  type TuneUpPackage,
} from '../content/packages';
import { HandlebarRail } from './art/handlebar-rail';
import { SiteLink } from './site-link';

const TILT_CLASSES = ['tag-tilt-1', 'tag-tilt-2', 'tag-tilt-3', 'tag-tilt-4'] as const;
const STRING_HEIGHTS = ['h-8', 'h-14', 'h-9', 'h-11'] as const;

export function ServiceTagCard({
  pkg,
  index,
  detailed = false,
  checklistMap,
}: {
  pkg: TuneUpPackage;
  index: number;
  detailed?: boolean;
  checklistMap?: Map<string, string>;
}) {
  const tilt = TILT_CLASSES[index % TILT_CLASSES.length];
  const stringHeight = pkg.featured ? 'h-14' : STRING_HEIGHTS[index % STRING_HEIGHTS.length];

  const cardInner = (
    <div className="flex flex-col items-center">
      {/* Hanging string from handlebar */}
      <span
        aria-hidden="true"
        className={`w-[2px] bg-ink ${detailed ? 'h-7' : stringHeight}`}
      />
      {/* Manila service tag */}
      <article
        className={`service-tag-clip relative flex w-full flex-col border-2 border-ink bg-tag px-5 pb-6 pt-8 text-tag-ink shadow-[4px_5px_0_rgba(29,27,25,0.35)] transition-transform ${tilt}`}
      >
        {/* Reinforced eyelet */}
        <span
          aria-hidden="true"
          className={`absolute left-1/2 top-2.5 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-ink ${
            pkg.featured ? 'bg-primary' : 'bg-steel'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-surface-raised" />
        </span>

        {/* Top badge row */}
        <div className="flex items-center justify-between gap-2 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-tag-muted">
          <span>{pkg.featured ? 'Workshop staple' : pkg.ebikeReady ? 'E-bike ready' : 'Service tag'}</span>
          <span>{formatTurnaround(pkg.turnaroundDays)}</span>
        </div>

        <h3 className="mt-2 font-display text-3xl tracking-wide text-tag-ink">
          {pkg.name}
        </h3>

        <p className="mt-1 font-mono text-2xl font-bold text-primary">
          {formatUsd(pkg.priceUsd)}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-tag-ink/90">
          {pkg.summary}
        </p>

        {!pkg.available ? (
          <p className="mt-3 border border-ink bg-tag-dark px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-tag-ink">
            Not taking bookings right now
          </p>
        ) : null}

        {detailed && checklistMap ? (
          <ul className="mt-4 space-y-1.5 border-t border-dashed border-tag-ink/35 pt-3 text-xs text-tag-ink">
            {pkg.includes.map((id) => (
              <li key={id} className="flex items-start gap-2">
                <span aria-hidden="true" className="font-mono font-bold text-primary">✓</span>
                <span>{checklistMap.get(id) ?? id}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <p className="mt-auto border-t border-dashed border-tag-ink/35 pt-3 text-xs font-medium text-tag-muted">
          Best for: {pkg.bestFor}
        </p>
      </article>
    </div>
  );

  if (detailed) {
    return <div className="w-full">{cardInner}</div>;
  }

  return (
    <SiteLink
      href="/tune-ups/"
      className="block w-[250px] shrink-0 snap-center no-underline hover:no-underline sm:w-auto"
    >
      {cardInner}
    </SiteLink>
  );
}

export function ServiceTagRail() {
  return (
    <div className="relative">
      {/* Handlebar rail spanning the width */}
      <HandlebarRail className="h-10 w-full sm:h-12" />

      {/* Hanging tags: horizontally scrollable with snap at 390px, 4-col rail on desktop */}
      <div className="-mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {packages.map((pkg, idx) => (
          <ServiceTagCard key={pkg.id} pkg={pkg} index={idx} />
        ))}
      </div>
    </div>
  );
}

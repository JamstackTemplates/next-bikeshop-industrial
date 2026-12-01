import { business, formatAddressLine, hasAddress, hasOpeningHours } from '../content/business';
import { formatHoursRange } from '../lib/hours';
import { site } from '../lib/site';
import { HeadBadge } from './art/head-badge';
import { SectionEdge } from './art/section-edge';
import {
  CableCutterIcon,
  ChainToolIcon,
  HexKeyIcon,
  SpokeWrenchIcon,
  TireLeverIcon,
  TorqueWrenchIcon,
} from './art/workshop-icons';
import { SiteLink } from './site-link';

export function SiteFooter() {
  const showAddress = hasAddress(business.address);
  const showHours = hasOpeningHours(business.hours);
  const addressLine = formatAddressLine(business.address);

  return (
    <footer className="relative bg-pegboard text-ink">
      <SectionEdge shape="rollers" side="top" fill="var(--surface-raised)" />
      <div className="wrap relative py-12">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity + contact details */}
          <div className="space-y-4 md:col-span-5">
            <SiteLink href="/" className="inline-block no-underline hover:no-underline">
              <HeadBadge compact>{site.name}</HeadBadge>
            </SiteLink>
            <div className="space-y-1.5 text-sm text-ink">
              {showAddress ? <p className="font-medium">{addressLine}</p> : null}
              <p>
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
          </div>

          {/* Workshop hours */}
          {showHours ? (
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
                Workshop hours
              </h2>
              <dl className="mt-3 grid grid-cols-[5.5rem_1fr] gap-y-1 font-mono text-xs text-ink">
                {business.hours.map((entry) => (
                  <div key={entry.day} className="contents">
                    <dt className="text-muted">{entry.day.slice(0, 3)}</dt>
                    <dd>{formatHoursRange(entry)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {/* Navigation */}
          <div className={showHours ? 'md:col-span-3' : 'md:col-span-7'}>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
              Workshop links
            </h2>
            <ul className="mt-3 space-y-2 font-display text-lg tracking-wide">
              <li><SiteLink href="/" className="hover:text-primary hover:underline">Home</SiteLink></li>
              <li><SiteLink href="/tune-ups/" className="hover:text-primary hover:underline">Tune-ups</SiteLink></li>
              <li><SiteLink href="/e-bikes/" className="hover:text-primary hover:underline">E-bikes</SiteLink></li>
              <li><SiteLink href="/workshop/" className="hover:text-primary hover:underline">Workshop</SiteLink></li>
              <li><SiteLink href="/contact/" className="hover:text-primary hover:underline">Contact</SiteLink></li>
            </ul>
          </div>
        </div>

        {/* Tool icon row + attribution */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <div className="flex items-center gap-4 text-steel" aria-hidden="true">
            <TireLeverIcon className="h-5 w-5" />
            <SpokeWrenchIcon className="h-5 w-5" />
            <TorqueWrenchIcon className="h-5 w-5" />
            <ChainToolIcon className="h-5 w-5" />
            <HexKeyIcon className="h-5 w-5" />
            <CableCutterIcon className="h-5 w-5" />
          </div>
          <p className="font-mono text-xs text-muted">
            Built with{' '}
            <a className="text-link no-underline hover:underline" href="https://jamstacks.net">
              jamstacks.net
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

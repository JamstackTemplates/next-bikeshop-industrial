import type { Metadata } from 'next';
import { TreadTrack } from '../../components/art/backdrops';
import { CopyEmail } from '../../components/copy-email';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { business, hasOpeningHours } from '../../content/business';
import { formatHoursRange } from '../../lib/hours';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Send a workshop enquiry about a tune-up, an e-bike service, a repair quote or a drop-off slot.',
  alternates: { canonical: absoluteUrl('/contact/') },
};

const MESSAGE_TIPS = [
  'Your bike’s make, model and rough year',
  'For e-bikes, the motor make and any error code on the display',
  'The package or repair you’re asking about',
  'What it’s doing (noises, slipping gears, soft brakes)',
  'The days you could drop it off',
] as const;

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const showHours = hasOpeningHours(business.hours);

  return (
    <>
      <PageHead eyebrow="Contact the bench" title="Workshop enquiries">
        <p>
          Ask about a tune-up, an e-bike service, a repair quote or a drop-off slot. We read every note at the bench and reply to confirm a drop-off slot and price.
        </p>
      </PageHead>

      <section className="relative overflow-hidden bg-bg pb-24 pt-14 sm:pb-28 sm:pt-18">
        <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
          <div className="bg-slab absolute inset-0" />
          <TreadTrack className="absolute left-[-10%] bottom-24 w-[120%] -rotate-[3deg] text-ink opacity-[0.06]" />
        </div>
        <div className="wrap relative grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Clipboard panel hosting the Jamstacks support form or email fallback */}
          <div className="lg:col-span-7">
            <div className="relative border-2 border-ink bg-surface p-6 pt-10 shadow-[6px_6px_0_var(--line)] sm:p-8 sm:pt-12">
              {/* Steel clipboard clip at top center */}
              <div
                aria-hidden="true"
                className="absolute -top-4 left-1/2 flex h-8 w-36 -translate-x-1/2 items-center justify-center rounded-t-md border-2 border-ink bg-steel shadow-[0_2px_0_var(--ink)]"
              >
                <span className="h-2.5 w-16 rounded-full border border-ink bg-surface-raised" />
              </div>

              <div aria-label="Enquiry form">
                {hosted ? (
                  <JamstacksSupportForm
                    siteId={site.jamstacksSite}
                    embedUrl={site.jamstacksEmbedUrl}
                    email={business.email}
                  />
                ) : (
                  <div className="space-y-4">
                    <p className="eyebrow">Direct workshop email</p>
                    <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
                      Write to the workshop directly
                    </h2>
                    <p className="text-base text-muted">
                      The online enquiry form is not connected on this preview. Send your message straight to our workshop email below and we will reply to confirm a drop-off slot and price.
                    </p>
                    <p className="pt-1 font-mono text-base">
                      <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                        {business.email}
                      </a>
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                Sending a message starts a workshop enquiry — we will reply to confirm a drop-off slot and price before any work begins. No payment is taken online.
              </p>
            </div>
          </div>

          {/* Right: Manila service tag ("Put this in your message") + visible email, phone & hours */}
          <aside aria-label="Contact details" className="space-y-6 lg:col-span-5">
            <div className="service-tag-clip relative border-2 border-ink bg-tag px-6 pb-6 pt-9 text-tag-ink shadow-[5px_5px_0_rgba(29,27,25,0.3)]">
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-3 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-ink bg-primary"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-surface-raised" />
              </span>

              <h2 className="font-display text-3xl uppercase tracking-wide text-tag-ink">
                Put this in your message
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-tag-ink">
                {MESSAGE_TIPS.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-0.5 font-mono font-bold text-primary">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 border-2 border-ink bg-surface p-6">
              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
                  Workshop email
                </h2>
                <p className="mt-1.5 font-mono text-sm">
                  <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <CopyEmail email={business.email} />
                </div>
              </div>

              {business.phone.trim() ? (
                <div className="border-t border-line pt-4">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
                    Workshop phone
                  </h2>
                  <p className="mt-1.5 font-mono text-sm">
                    <a className="text-link" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>
                      {business.phone}
                    </a>
                  </p>
                </div>
              ) : null}

              {showHours ? (
                <div className="border-t border-line pt-4">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
                    Hours
                  </h2>
                  <div className="mt-3">
                    <OpenBadge hours={business.hours} />
                  </div>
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
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

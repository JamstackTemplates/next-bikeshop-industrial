import { TreadTrack } from '../components/art/backdrops';
import { DroppedChainArt } from '../components/art/dropped-chain';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="deco pointer-events-none absolute inset-0">
        <div className="bg-drafting fade-radial absolute inset-0" />
        <TreadTrack className="absolute left-[-10%] top-[38%] w-[120%] -rotate-[6deg] text-ink opacity-[0.05]" />
      </div>
      <div className="wrap relative py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <DroppedChainArt className="mx-auto h-auto w-full max-w-lg" />
        <p className="eyebrow mt-6">Error 404</p>
        <h1 className="mt-2 font-display text-[clamp(2.6rem,6vw,4.5rem)] uppercase tracking-wide text-ink">
          This page dropped its chain.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-muted">
          The link you followed isn’t on the stand. Pick a tag below to get back onto the trail.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <SiteLink
            href="/"
            className="service-tag-clip border-2 border-ink bg-tag px-5 py-3 font-display text-xl tracking-wide text-tag-ink no-underline shadow-[3px_3px_0_var(--ink)] hover:bg-primary hover:text-on-primary"
          >
            Back to Home
          </SiteLink>
          <SiteLink
            href="/tune-ups/"
            className="service-tag-clip border-2 border-ink bg-tag px-5 py-3 font-display text-xl tracking-wide text-tag-ink no-underline shadow-[3px_3px_0_var(--ink)] hover:bg-primary hover:text-on-primary"
          >
            Compare tune-ups
          </SiteLink>
          <SiteLink
            href="/contact/"
            className="service-tag-clip border-2 border-ink bg-tag px-5 py-3 font-display text-xl tracking-wide text-tag-ink no-underline shadow-[3px_3px_0_var(--ink)] hover:bg-primary hover:text-on-primary"
          >
            Workshop enquiries
          </SiteLink>
        </div>
      </div>
      </div>
    </section>
  );
}

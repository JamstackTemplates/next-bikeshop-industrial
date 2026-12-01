'use client';

import { useState } from 'react';
import { DarkModeToggle } from 'jamstacks';
import { site } from '../lib/site';
import { HeadBadge } from './art/head-badge';
import { SiteLink } from './site-link';

const NAV_ITEMS = [
  { href: '/tune-ups/', label: 'Tune-ups' },
  { href: '/e-bikes/', label: 'E-bikes' },
  { href: '/workshop/', label: 'Workshop' },
  { href: '/contact/', label: 'Contact' },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-40 bg-brushed-steel">
      <div className="wrap flex min-h-20 items-center justify-between gap-3 py-2.5">
        <SiteLink
          href="/"
          className="no-underline hover:no-underline focus-visible:outline-offset-4"
          aria-label={`${site.name} — Home`}
        >
          <HeadBadge>{site.name}</HeadBadge>
        </SiteLink>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <SiteLink key={item.href} href={item.href} markCurrent="page" className="nav-link">
              {item.label}
            </SiteLink>
          ))}
          <DarkModeToggle />
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <DarkModeToggle />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-workshop-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex min-h-11 items-center gap-2 rounded-ui border-2 border-ink bg-surface px-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink"
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {menuOpen ? (
                <path d="M5 5l10 10M15 5L5 15" />
              ) : (
                <path d="M3 5h14M3 10h14M3 15h14" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <nav
          id="mobile-workshop-nav"
          aria-label="Mobile"
          className="border-y-2 border-ink bg-surface md:hidden"
        >
          <div className="wrap flex flex-col gap-1 py-3">
            {NAV_ITEMS.map((item) => (
              <SiteLink
                key={item.href}
                href={item.href}
                markCurrent="page"
                onClick={() => setMenuOpen(false)}
                className="nav-link py-2 text-xl"
              >
                {item.label}
              </SiteLink>
            ))}
          </div>
        </nav>
      ) : null}
      <div aria-hidden="true" className="riveted-seam" />
    </header>
  );
}

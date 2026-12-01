'use client';

import { useState, type KeyboardEvent } from 'react';
import {
  CHECKLIST_GROUP_LABELS,
  checklistItems,
  formatTurnaround,
  formatUsd,
  getFeaturedPackage,
  packages,
  type ChecklistGroup,
  type TuneUpPackage,
} from '../content/packages';
import { SiteLink } from './site-link';

const CX = 250;
const CY = 250;
const RIM_R = 178;
const HUB_R = 58;
const LABEL_R = 216;

// Compute radial group label positions based on the average angle of items in each group
function getGroupArcs() {
  const groups: ChecklistGroup[] = ['safety', 'brakes', 'drivetrain', 'wheels', 'contact-points', 'electrical'];
  return groups.map((group) => {
    const indices = checklistItems
      .map((item, idx) => (item.group === group ? idx : -1))
      .filter((idx) => idx >= 0);
    const avgIdx = indices.reduce((sum, i) => sum + i, 0) / indices.length;
    const angleDeg = (avgIdx * 360) / checklistItems.length - 90;
    const rad = (angleDeg * Math.PI) / 180;
    return {
      group,
      label: CHECKLIST_GROUP_LABELS[group],
      x: Math.round((CX + Math.cos(rad) * LABEL_R) * 100) / 100,
      y: Math.round((CY + Math.sin(rad) * LABEL_R) * 100) / 100,
    };
  });
}

const GROUP_ARCS = getGroupArcs();

/** Round SVG coordinates so server and browser trig results serialise identically (avoids hydration mismatches). */
function round2(n: number) {
  return Math.round(n * 100) / 100;
}

function spokeGeometry(index: number, total: number, tensioned: boolean) {
  const angleDeg = (index * 360) / total - 90;
  const rad = (angleDeg * Math.PI) / 180;
  const x1 = CX + Math.cos(rad) * HUB_R;
  const y1 = CY + Math.sin(rad) * HUB_R;
  const x2 = CX + Math.cos(rad) * (RIM_R - 8);
  const y2 = CY + Math.sin(rad) * (RIM_R - 8);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  // Perpendicular slack bow when excluded; straight line when tensioned
  const bow = tensioned ? 0 : 12;
  const px = -Math.sin(rad) * bow;
  const py = Math.cos(rad) * bow;
  const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${(mx + px).toFixed(1)} ${(my + py).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  const nx = CX + Math.cos(rad) * (RIM_R - 5);
  const ny = CY + Math.sin(rad) * (RIM_R - 5);
  return { d, x1: round2(x1), y1: round2(y1), x2: round2(x2), y2: round2(y2), nx: round2(nx), ny: round2(ny) };
}

export function LacingWheelComparator({
  mode = 'compact',
}: {
  mode?: 'compact' | 'full';
}) {
  const featured = getFeaturedPackage();
  const [selectedId, setSelectedId] = useState<string>(featured.id);
  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  const selected: TuneUpPackage = packages.find((p) => p.id === selectedId) ?? featured;
  const includedSet = new Set(selected.includes);

  const handleRadioKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % packages.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + packages.length) % packages.length;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const nextPkg = packages[nextIdx];
      setSelectedId(nextPkg.id);
      const nextEl = document.getElementById(`wheel-pkg-${mode}-${nextPkg.id}`);
      nextEl?.focus();
    }
  };

  const wheelSvg = (
    <div className="relative mx-auto w-full max-w-[490px]">
      <svg
        viewBox="-42 -18 584 536"
        className="h-auto w-full"
        role="img"
        aria-label={`Lacing wheel showing ${selected.includes.length} of ${checklistItems.length} tensioned copper spokes for ${selected.name}`}
      >
        {/* Outer tire silhouette */}
        <circle cx={CX} cy={CY} r={RIM_R + 12} fill="none" stroke="var(--ink)" strokeWidth="14" />
        {/* Copper rim + highlight band */}
        <circle cx={CX} cy={CY} r={RIM_R} fill="none" stroke="var(--primary)" strokeWidth="10" />
        <circle cx={CX} cy={CY} r={RIM_R - 3} fill="none" stroke="var(--copper-bright)" strokeWidth="2.5" />
        <circle cx={CX} cy={CY} r={RIM_R + 5} fill="none" stroke="var(--ink)" strokeWidth="2" />
        <circle cx={CX} cy={CY} r={RIM_R - 5} fill="none" stroke="var(--ink)" strokeWidth="2" />

        {/* 16 Spokes */}
        {checklistItems.map((item, idx) => {
          const isIncluded = includedSet.has(item.id);
          const isHighlighted = activeItemId === item.id;
          const geom = spokeGeometry(idx, checklistItems.length, isIncluded);

          const strokeColor = isHighlighted
            ? 'var(--patina)'
            : isIncluded
              ? 'var(--primary)'
              : 'var(--steel)';

          return (
            <g
              key={item.id}
              tabIndex={0}
              role="button"
              aria-label={`${item.label}: ${isIncluded ? 'included' : 'not included'} in ${selected.name}`}
              onMouseEnter={() => setActiveItemId(item.id)}
              onMouseLeave={() => setActiveItemId(null)}
              onFocus={() => setActiveItemId(item.id)}
              onBlur={() => setActiveItemId(null)}
              className="cursor-pointer focus:outline-none"
            >
              {/* Wide invisible hit target */}
              <path d={geom.d} fill="none" stroke="transparent" strokeWidth="14" />
              {/* Visible spoke */}
              <path
                d={geom.d}
                fill="none"
                stroke={strokeColor}
                strokeWidth={isHighlighted ? 5 : isIncluded ? 3.2 : 1.8}
                strokeOpacity={isHighlighted ? 1 : isIncluded ? 1 : 0.45}
                strokeLinecap="round"
                className="wheel-spoke"
              />
              {/* Spoke nipple at rim */}
              <circle
                cx={geom.nx}
                cy={geom.ny}
                r={isHighlighted ? 5.5 : isIncluded ? 4 : 2.5}
                fill={isHighlighted ? 'var(--patina)' : isIncluded ? 'var(--copper-bright)' : 'var(--steel)'}
                stroke="var(--ink)"
                strokeWidth="1.2"
              />
            </g>
          );
        })}

        {/* Steel center hub */}
        <circle cx={CX} cy={CY} r={HUB_R + 6} fill="var(--steel)" stroke="var(--ink)" strokeWidth="2.5" />
        <circle cx={CX} cy={CY} r={HUB_R} fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />

        {/* Rim group labels */}
        {GROUP_ARCS.map((arc) => (
          <text
            key={arc.group}
            x={arc.x}
            y={arc.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="var(--muted)"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            className="select-none uppercase tracking-wider"
          >
            {arc.label}
          </text>
        ))}
      </svg>

      {/* Live HTML center hub readout */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center text-center">
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
            {selected.name}
          </span>
          <span className="font-display text-3xl leading-none text-ink sm:text-4xl">
            {formatUsd(selected.priceUsd)}
          </span>
          <span className="mt-0.5 font-mono text-[0.7rem] font-medium text-primary dark:text-copper-bright">
            {formatTurnaround(selected.turnaroundDays)}
          </span>
        </div>
      </div>
    </div>
  );

  const packageSelector = (
    <div>
      <div
        role="radiogroup"
        aria-label="Choose a tune-up package"
        className="flex flex-wrap gap-2.5"
      >
        {packages.map((pkg, idx) => {
          const isSelected = pkg.id === selected.id;
          return (
            <button
              key={pkg.id}
              id={`wheel-pkg-${mode}-${pkg.id}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedId(pkg.id)}
              onKeyDown={(e) => handleRadioKeyDown(e, idx)}
              className={`service-tag-clip relative flex min-h-12 flex-col items-start border-2 px-4 pb-2.5 pt-3 text-left transition-transform ${
                isSelected
                  ? 'border-ink bg-primary text-on-primary shadow-[3px_3px_0_var(--ink)]'
                  : 'border-ink bg-tag text-tag-ink hover:-translate-y-0.5'
              }`}
            >
              <span className="font-display text-lg leading-none tracking-wide">
                {pkg.name}
              </span>
              <span
                className={`mt-1 font-mono text-xs font-semibold ${
                  isSelected ? 'text-on-primary/90' : 'text-tag-muted'
                }`}
              >
                {formatUsd(pkg.priceUsd)} · {formatTurnaround(pkg.turnaroundDays)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Polite screen-reader announcement */}
      <p className="sr-only" aria-live="polite">
        {selected.name}: {formatUsd(selected.priceUsd)}, {formatTurnaround(selected.turnaroundDays)}, includes {selected.includes.length} of {checklistItems.length} workshop checks.
      </p>
    </div>
  );

  if (mode === 'compact') {
    return (
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">{wheelSvg}</div>
        <div className="space-y-6 lg:col-span-6">
          {packageSelector}

          <div className="border-2 border-ink bg-surface p-5 shadow-[4px_4px_0_var(--line)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
              <h3 className="font-display text-2xl tracking-wide text-ink">
                {selected.name}
              </h3>
              <span className="font-mono text-xs font-semibold text-muted">
                {selected.includes.length} of {checklistItems.length} spokes tensioned
              </span>
            </div>
            <p className="mt-3 text-sm text-muted">{selected.summary}</p>
            {!selected.available ? (
              <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Not taking bookings right now
              </p>
            ) : null}

            <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
              {checklistItems.map((item) => {
                const included = includedSet.has(item.id);
                const highlighted = activeItemId === item.id;
                return (
                  <li
                    key={item.id}
                    onMouseEnter={() => setActiveItemId(item.id)}
                    onMouseLeave={() => setActiveItemId(null)}
                    className={`flex items-start gap-2 rounded-ui px-2 py-1 text-sm transition-colors ${
                      highlighted
                        ? 'bg-primary/15 text-ink'
                        : included
                          ? 'text-ink'
                          : 'text-muted/65'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 font-mono text-xs font-bold ${
                        included ? 'text-primary dark:text-copper-bright' : 'text-muted/50'
                      }`}
                    >
                      {included ? '✓' : '—'}
                    </span>
                    <span className={included ? 'font-medium' : 'line-through decoration-line'}>
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span className="font-mono text-xs text-muted">
                Best for: {selected.bestFor}
              </span>
              <SiteLink href="/tune-ups/" className="text-link text-sm">
                Full service sheet
              </SiteLink>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Full mode for /tune-ups/ with the complete service-sheet <table>
  return (
    <div className="space-y-8">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">{wheelSvg}</div>
        <div className="space-y-4 lg:col-span-7">
          {packageSelector}
          <p className="text-sm text-muted">
            Select a package tag or hover any spoke or checklist row to trace what is tensioned on the stand.
          </p>

          {/* Printed workshop service sheet table */}
          <div className="overflow-x-auto border-2 border-ink bg-surface shadow-[5px_5px_0_var(--line)]">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Workshop service sheet comparing all tune-up packages
              </caption>
              <thead>
                <tr className="border-b-2 border-ink bg-brushed-steel">
                  <th scope="col" className="px-3 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                    Workshop check
                  </th>
                  {packages.map((pkg) => {
                    const isColSelected = pkg.id === selected.id;
                    return (
                      <th
                        key={pkg.id}
                        scope="col"
                        className={`px-2.5 py-3 text-center font-mono text-xs ${
                          isColSelected
                            ? 'bg-primary text-on-primary'
                            : 'text-ink'
                        }`}
                      >
                        <span className="block font-display text-base font-normal tracking-wide">
                          {pkg.name}
                        </span>
                        <span className="block text-[0.72rem] font-semibold">
                          {formatUsd(pkg.priceUsd)}
                        </span>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {checklistItems.map((item) => {
                  const isRowActive = activeItemId === item.id;
                  return (
                    <tr
                      key={item.id}
                      onMouseEnter={() => setActiveItemId(item.id)}
                      onMouseLeave={() => setActiveItemId(null)}
                      className={`border-b border-line last:border-b-0 ${
                        isRowActive ? 'bg-primary/12' : ''
                      }`}
                    >
                      <th scope="row" className="px-3 py-2 font-normal text-ink">
                        <span className="block font-medium">{item.label}</span>
                        <span className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">
                          {CHECKLIST_GROUP_LABELS[item.group]}
                        </span>
                      </th>
                      {packages.map((pkg) => {
                        const hasItem = pkg.includes.includes(item.id);
                        const isColSelected = pkg.id === selected.id;
                        return (
                          <td
                            key={pkg.id}
                            className={`px-2.5 py-2 text-center font-mono text-sm ${
                              isColSelected ? 'bg-primary/10 font-bold' : ''
                            }`}
                          >
                            {hasItem ? (
                              <span
                                aria-label="Included"
                                className="text-primary dark:text-copper-bright"
                              >
                                ✓
                              </span>
                            ) : (
                              <span aria-label="Not included" className="text-muted/45">
                                —
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

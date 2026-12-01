'use client';

import { useState } from 'react';
import { EbikeCutaway } from './art/ebike-cutaway';

export interface EbikePartInfo {
  id: string;
  number: number;
  title: string;
  description: string;
}

export function EbikeExplorer({ parts }: { parts: readonly EbikePartInfo[] }) {
  const [activeId, setActiveId] = useState<string>(parts[0]?.id ?? 'motor');

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className="border-2 border-ink bg-surface p-4 shadow-[5px_5px_0_var(--line)] sm:p-6 lg:col-span-7">
        <EbikeCutaway
          interactive
          activePartId={activeId}
          onSelectPart={setActiveId}
          className="h-auto w-full"
        />
        <p className="mt-3 font-mono text-xs text-muted">
          Select any numbered point on the bike or in the list to highlight it.
        </p>
      </div>

      <ol className="space-y-3 lg:col-span-5">
        {parts.map((part) => {
          const isActive = part.id === activeId;
          return (
            <li
              key={part.id}
              className={`border-2 transition-colors ${
                isActive
                  ? 'border-primary bg-surface shadow-[4px_4px_0_var(--primary)]'
                  : 'border-line bg-surface/70'
              }`}
            >
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(part.id)}
                className="flex w-full items-start gap-3.5 p-4 text-left"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-ink font-mono text-xs font-bold ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'bg-tag text-tag-ink'
                  }`}
                >
                  {part.number}
                </span>
                <span className="block">
                  <span className="block font-display text-xl tracking-wide text-ink">
                    {part.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    {part.description}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

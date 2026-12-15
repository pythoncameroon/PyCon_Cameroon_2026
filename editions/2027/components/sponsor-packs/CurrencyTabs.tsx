'use client';

/* Currency switch for the packs. Accessible tabs: roving tabindex, arrow keys, Home / End. */

import { useRef, type KeyboardEvent } from 'react';
import { T } from '../T';
import type { Currency } from './shared';

const TABS: { id: Currency; en: string; fr: string }[] = [
  { id: 'usd', en: 'International (USD)', fr: 'International (USD)' },
  { id: 'xaf', en: 'Local (XAF)', fr: 'Local (FCFA)' },
];

export const tabId = (base: string, c: Currency) => `${base}-tab-${c}`;
export const panelId = (base: string) => `${base}-panel`;

export default function CurrencyTabs({
  base,
  value,
  onChange,
  className = '',
}: {
  /** Unique prefix for the ids that tie the tabs to their panel. */
  base: string;
  value: Currency;
  onChange: (c: Currency) => void;
  className?: string;
}) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % TABS.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TABS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(TABS[next].id);
    refs.current[TABS[next].id]?.focus();
  };

  return (
    <div className={`sp-packs__tabs ${className}`}>
      <div className="sp-packs__tablist" role="tablist" aria-label="Currency / Devise">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            type="button"
            role="tab"
            id={tabId(base, t.id)}
            aria-selected={value === t.id}
            aria-controls={panelId(base)}
            tabIndex={value === t.id ? 0 : -1}
            className="sp-packs__tab"
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <T en={t.en} fr={t.fr} />
          </button>
        ))}
      </div>
    </div>
  );
}

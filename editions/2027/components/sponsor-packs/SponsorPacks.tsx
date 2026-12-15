'use client';

/* The 2027 sponsorship packs: one editorial row per pack, the benefits folding away on phones. */

import { useState } from 'react';
import { SPONSOR_PACKS } from '../../content/sponsorship';
import { T } from '../T';
import CurrencyTabs, { panelId, tabId } from './CurrencyTabs';
import { Check, PackCta, PackPrice, type Currency } from './shared';

export default function SponsorPacks() {
  const base = 'sp-packs';
  // International first: it is the default tab.
  const [currency, onCurrency] = useState<Currency>('usd');
  // Diamond starts open; on wide screens every row is open whatever this says.
  const [open, setOpen] = useState<Record<string, boolean>>({ diamond: true });
  return (
    <div className="sp-packs">
      <CurrencyTabs base={base} value={currency} onChange={onCurrency} className="sp-packs__tabs--sticky" />
      <div role="tabpanel" id={panelId(base)} aria-labelledby={tabId(base, currency)}>
        <ol className="sp-packs__rows">
          {SPONSOR_PACKS.map((pack, i) => {
            const featured = i === 0;
            const isOpen = !!open[pack.id];
            const listId = `${base}-${pack.id}-benefits`;
            return (
              <li key={pack.id} className={`sp-packs__row${featured ? ' sp-packs__row--featured' : ''}`} data-pack={pack.id}>
                <div className="sp-packs__row-head">
                  <div className="sp-packs__row-title">
                    <p className="sp-packs__kicker eyebrow">
                      <T v={pack.kicker} />
                    </p>
                    <h3 className="sp-packs__name h3">
                      <T v={pack.name} />
                    </h3>
                    <p className="sp-packs__tagline">
                      <T v={pack.tagline} />
                    </p>
                  </div>
                  <div className="sp-packs__row-side">
                    <p className="sp-packs__price-row">
                      <PackPrice pack={pack} currency={currency} />
                    </p>
                    <PackCta pack={pack} className={featured ? 'btn btn--taxi' : 'btn btn--line'} />
                  </div>
                </div>
                <button
                  type="button"
                  className="sp-packs__toggle"
                  aria-expanded={isOpen}
                  aria-controls={listId}
                  onClick={() => setOpen((o) => ({ ...o, [pack.id]: !o[pack.id] }))}
                >
                  <T en={isOpen ? 'Hide the benefits' : 'See the benefits'} fr={isOpen ? 'Masquer les avantages' : 'Voir les avantages'} />
                  <span className="sp-packs__chev" aria-hidden="true" />
                </button>
                <ul className="sp-packs__benefits" id={listId} data-open={isOpen}>
                  {pack.benefits.map((b) => (
                    <li key={b.en}>
                      <Check />
                      <span>
                        <T v={b} />
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

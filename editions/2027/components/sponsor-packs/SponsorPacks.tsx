'use client';

/* The 2027 sponsorship packs: one editorial row per pack, the benefits folding away on phones. */

import { useCallback, useLayoutEffect, useState } from 'react';
import { SPONSOR_PACKS } from '../../content/sponsorship';
import { T } from '../T';
import CurrencyTabs, { panelId, tabId } from './CurrencyTabs';
import { Check, PackCta, PackPrice, type Currency } from './shared';

/* ?deck=international|local, like the 2026 edition; case-insensitive, anything else means international. */
const PARAM = 'deck';
const DECK: Record<Currency, string> = { usd: 'international', xaf: 'local' };

export default function SponsorPacks() {
  const base = 'sp-packs';
  // International first: it is the default tab.
  const [currency, setCurrency] = useState<Currency>('usd');
  // No price fade on the first paint: a link that asks for the local prices should not show USD fading to FCFA.
  const [instant, setInstant] = useState(true);

  // The static page ships the USD prices; before the first paint the address picks the tab.
  useLayoutEffect(() => {
    let scroll: ReturnType<typeof setTimeout> | undefined;
    const deck = new URLSearchParams(window.location.search).get(PARAM);
    if (deck !== null) {
      setCurrency(deck.toLowerCase() === 'local' ? 'xaf' : 'usd');
      // bring the packs into view without touching the address (a beat after hydration, once the page's scroll setup has run)
      scroll = setTimeout(() => document.getElementById('packs')?.scrollIntoView(), 300);
    }
    const raf = requestAnimationFrame(() => setInstant(false));
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(scroll);
    };
  }, []);

  const onCurrency = useCallback((c: Currency) => {
    setCurrency(c);
    // replaceState, not push: Back is not filled with tab switches, and Next does not navigate.
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, DECK[c]);
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  }, []);

  // Diamond starts open; on wide screens every row is open whatever this says.
  const [open, setOpen] = useState<Record<string, boolean>>({ diamond: true });
  return (
    <div className={`sp-packs${instant ? ' sp-packs--instant' : ''}`}>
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

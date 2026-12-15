'use client';

/* Pieces of the sponsorship packs: price, check mark, call to action. */

import { Arrow } from '../Mark';
import { T } from '../T';
import { LINKS, SITE } from '../../lib/site';
import type { SponsorPack } from '../../content/sponsorship';

export type Currency = 'usd' | 'xaf';

export const CURRENCY_CODE: Record<Currency, 'USD' | 'XAF'> = { usd: 'USD', xaf: 'XAF' };

/** The price split in the currency mark and the amount, so each can be set at its own size. */
function priceParts(amount: number, currency: Currency, locale: 'en-US' | 'fr-FR') {
  const parts = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: CURRENCY_CODE[currency],
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
    // dollars read as the ISO code ("USD 8,500" / "8 500 USD"); francs read "XAF 2,000,000" in English and "2 000 000 FCFA" in French.
    ...(currency === 'usd' || locale === 'en-US' ? { currencyDisplay: 'code' as const } : {}),
  }).formatToParts(amount);
  const at = parts.findIndex((p) => p.type === 'currency');
  const first = parts.findIndex((p) => p.type === 'integer');
  const unit = parts[at]?.value ?? CURRENCY_CODE[currency];
  const figure = parts
    .filter((p) => p.type !== 'currency')
    .map((p) => p.value)
    .join('')
    .replace(/^[\s  ]+|[\s  ]+$/g, '');
  return { unit, figure, unitFirst: at < first };
}

function PriceIn({ amount, currency, locale }: { amount: number; currency: Currency; locale: 'en-US' | 'fr-FR' }) {
  const { unit, figure, unitFirst } = priceParts(amount, currency, locale);
  const u = <span className="sp-packs__unit">{unit}</span>;
  const n = <span className="sp-packs__amount">{figure}</span>;
  return unitFirst ? (
    <>
      {u}
      {n}
    </>
  ) : (
    <>
      {n}
      {u}
    </>
  );
}

/**
 * A pack price in the visitor's format: "USD 8,500" / "XAF 2,000,000" in English, "8 500 USD" / "2 000 000 FCFA"
 * in French. The wrapper is keyed on the currency, so a change replays the short fade in pages.css.
 */
export function PackPrice({ pack, currency }: { pack: SponsorPack; currency: Currency }) {
  const amount = pack[currency];
  return (
    <span className="sp-packs__price" key={currency} data-currency={currency}>
      <T
        en={<PriceIn amount={amount} currency={currency} locale="en-US" />}
        fr={<PriceIn amount={amount} currency={currency} locale="fr-FR" />}
      />
    </span>
  );
}

export function Check() {
  return (
    <svg className="sp-packs__check" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M3.5 8.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The "Choose this pack" button: opens the organisers' mail with the pack in the subject. */
export function PackCta({ pack, className = 'btn btn--line' }: { pack: SponsorPack; className?: string }) {
  // One fixed language, so the server HTML and the client agree.
  const subject = `Pack ${pack.name.en} – PyCon Cameroon ${SITE.year}`;
  return (
    <a className={`${className} sp-packs__cta`} href={LINKS.mail(subject)}>
      <T en="Choose this pack" fr="Choisir ce pack" />
      <span className="sr-only">
        {' '}
        <T v={pack.name} />
      </span>{' '}
      <Arrow />
    </a>
  );
}

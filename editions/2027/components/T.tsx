import type { ReactNode } from 'react';

/** A piece of text in both languages. Content files use it for every visible string. */
export type L = { en: string; fr: string };

/**
 * Both languages are rendered and CSS shows the one matching <html lang> (globals.css), which the boot
 * script in app/layout.tsx sets from the visitor's choice before the first paint, so there is no flash
 * and server components stay server components. Pass `en`/`fr`, or `v` with a string or an `L`.
 * For attributes (alt, aria-label) inside client components, use `useTr()` from lib/i18n instead.
 */
export function T({ en, fr, v }: { en?: ReactNode; fr?: ReactNode; v?: string | L }) {
  if (typeof v === 'string') return <>{v}</>;
  const e = v ? v.en : en;
  const f = v ? v.fr : fr;
  return (
    <>
      <span data-l="en" lang="en">
        {e}
      </span>
      <span data-l="fr" lang="fr">
        {f}
      </span>
    </>
  );
}

/**
 * Long copy for wide screens, its opening for phones: the first `keep` sentences always show and the
 * rest is hidden at phone width (`.wide-only` in globals.css). One text, so the two never drift apart.
 */
export function Brief({ v, keep = 1 }: { v: L; keep?: number }) {
  const cut = (text: string) => {
    const parts = text.split(/(?<=[.!?])\s+/);
    const head = parts.slice(0, keep).join(' ');
    const rest = parts.slice(keep).join(' ');
    return rest ? (
      <>
        {head} <span className="wide-only">{rest}</span>
      </>
    ) : (
      head
    );
  };
  return <T en={cut(v.en)} fr={cut(v.fr)} />;
}

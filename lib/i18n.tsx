'use client';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/**
 * English / French for the shared chrome (header, menu) and the home hero.
 * The choice is remembered on this device and mirrored on <html lang>.
 */
export type Lang = 'en' | 'fr';

export const DICT = {
  en: {
    nav: { about: 'About', programme: 'Programme', ubucon: 'UbuCon', speakers: 'Speakers', sponsors: 'Sponsors', attend: 'Attend', venue: 'Venue' },
    home: 'Home',
    getUpdates: 'Get updates',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    pastEdition: 'Past edition',
    themeDark: 'Switch to dark theme',
    themeLight: 'Switch to light theme',
    language: 'Language',
    hero: {
      title: ['Came for', 'the code,', 'stayed for', 'the community.'],
      tagline: 'Big ideas. Real connections. Unmistakably Cameroon. Join the Python community in a city that never does ordinary.',
      edition: '2nd edition',
      seeYou: ['On se voit', 'là-bas.'],
      buyTickets: 'Buy tickets',
      ticketInfo: 'Ticket info',
      agenda: 'View agenda',
      statueAlt: 'La Nouvelle Liberté, the scrap-metal statue of a figure holding a globe above its head on the Deïdo roundabout in Douala',
    },
  },
  fr: {
    nav: { about: 'À propos', programme: 'Programme', ubucon: 'UbuCon', speakers: 'Intervenants', sponsors: 'Sponsors', attend: 'Participer', venue: 'Lieu' },
    home: 'Accueil',
    getUpdates: 'Rester informé',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    pastEdition: 'Édition précédente',
    themeDark: 'Passer au thème sombre',
    themeLight: 'Passer au thème clair',
    language: 'Langue',
    hero: {
      title: ['Venus pour', 'le code,', 'restés pour', 'la communauté.'],
      tagline: 'De grandes idées. De vraies rencontres. Résolument camerounais. Rejoins la communauté Python dans une ville qui ne fait jamais dans l’ordinaire.',
      edition: '2e édition',
      seeYou: ['On se voit', 'là-bas.'],
      buyTickets: 'Acheter un billet',
      ticketInfo: 'Infos billetterie',
      agenda: 'Voir le programme',
      statueAlt: 'La Nouvelle Liberté, la statue en métal de récupération d’un personnage tenant un globe au-dessus de sa tête, au rond-point Deïdo à Douala',
    },
  },
} as const;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (typeof DICT)['en'] | (typeof DICT)['fr'] };

const LangContext = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: DICT.en });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('pycon:lang');
    } catch {
      // storage blocked: fall back to the browser language
    }
    const initial: Lang = saved === 'fr' || saved === 'en' ? saved : navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
    setLangState(initial);
    setReady(true);
  }, []);

  // The boot script already set <html lang> before paint; only write it once the saved choice is known.
  useEffect(() => {
    if (ready) document.documentElement.lang = lang;
  }, [lang, ready]);

  const current = useRef<Lang>(lang);
  current.current = lang;

  const setLang = useCallback((l: Lang) => {
    if (l === current.current) return;
    try {
      localStorage.setItem('pycon:lang', l);
    } catch {
      // the switch still works for this visit
    }
    // French runs longer than English, so every section changes height. Without care the visitor lands
    // in another part of the page and the pinned sections keep their old measurements.
    const apply = () => {
      const restore = holdPlace();
      flushSync(() => setLangState(l));
      document.documentElement.lang = l;
      ScrollTrigger.refresh();
      restore();
      window.dispatchEvent(new Event('pycon:lang'));
    };
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(apply);
    else apply();
  }, []);

  return <LangContext.Provider value={{ lang, setLang, t: DICT[lang] }}>{children}</LangContext.Provider>;
}

/**
 * Remembers the first piece of content in view and where it sits. The returned function scrolls the
 * page so that same piece is back in the same spot once the text has changed length.
 */
function holdPlace(): () => void {
  if (window.scrollY < 8) return () => {};
  const line = 96; // just under the fixed header
  let el: Element | null = null;
  let top = 0;
  for (const c of document.querySelectorAll('main :is(h1, h2, h3, h4, p, li, dt, summary, figure, img)')) {
    const r = c.getBoundingClientRect();
    if (r.height > 0 && r.bottom > line) {
      // a pinned section does not move with the scroll; its spacer does
      el = c.closest('.pin-spacer') ?? c;
      top = el.getBoundingClientRect().top;
      break;
    }
  }
  return () => {
    if (!el || !el.isConnected) return;
    const shift = el.getBoundingClientRect().top - top;
    if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: 'instant' });
  };
}

export const useLang = () => useContext(LangContext);

/** For attributes in client components (alt, aria-label, title): `tr('Close', 'Fermer')`. */
export function useTr() {
  const { lang } = useLang();
  return (en: string, fr: string) => (lang === 'fr' ? fr : en);
}

/** EN | FR segmented switch. */
export function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div className={`lang ${className}`} role="group" aria-label={t.language} data-active={lang}>
      {(['en', 'fr'] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          className="lang__btn"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          aria-label={l === 'en' ? 'English' : 'Français'}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

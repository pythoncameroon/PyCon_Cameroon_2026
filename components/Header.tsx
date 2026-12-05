'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { DICT, LangSwitch, useLang, useTr } from '../lib/i18n';
import { LINKS, NAV, SITE, SOCIAL, UPDATES_SUBJECT } from '../lib/site';
import Image from 'next/image';
import { Arrow } from './Mark';
import { T } from './T';
import './header.css';

const NAV_KEY = {
  '/about': 'about',
  '/agenda': 'programme',
  '/ubucon': 'ubucon',
  '/speakers': 'speakers',
  '/sponsors': 'sponsors',
  '/attend': 'attend',
  '/venue': 'venue',
} as const;

export default function Header() {
  const pathname = usePathname();
  const { t } = useLang();
  const tr = useTr();
  // Visible labels render both languages (components/T.tsx) so French shows from the first paint.
  const label = (href: string, fallback: string) => {
    const key = NAV_KEY[href as keyof typeof NAV_KEY];
    return key ? <T en={DICT.en.nav[key]} fr={DICT.fr.nav[key]} /> : fallback;
  };
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // the bar tightens once the page scrolls under it
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the phone menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('menu-open');
    const bar = panel.current?.parentElement;
    if (bar && panel.current) panel.current.style.top = `${bar.getBoundingClientRect().bottom - 1}px`;
    panel.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key === 'Tab' && panel.current) {
        const items = panel.current.querySelectorAll<HTMLElement>('a, button');
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          button.current?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          button.current?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.classList.remove('menu-open');
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* data-lenis-prevent while open: the wheel over the bar no longer scrolls the locked page behind the menu */}
      <header className="bar" data-open={open || undefined} data-stuck={stuck || undefined} data-lenis-prevent={open || undefined}>
        <div className="wrap bar__in">
          <Link href="/" className="brand" aria-label={tr(`${SITE.name} ${SITE.year}, home`, `${SITE.name} ${SITE.year}, accueil`)}>
            <Image src="/hero/badge.webp" alt="" width={60} height={60} className="brand__mark" priority />
            <span className="brand__name" aria-hidden="true">
              <span>PyCon</span>
              <span>Cameroon</span>
            </span>
          </Link>

          <nav className="nav" aria-label={tr('Main', 'Principale')}>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isCurrent(n.href) ? 'page' : undefined}
                    className={n.href === '/ubucon' ? 'nav__ubucon' : undefined}
                  >
                    {n.href === '/ubucon' && <Image src="/partners/ubucon-cameroon.webp" alt="" width={18} height={18} />}
                    {label(n.href, n.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="bar__end">
            <Prefs className="bar__prefs" />
            <a className="btn btn--blue bar__cta" href={LINKS.mail(UPDATES_SUBJECT)}>
              <T en={DICT.en.getUpdates} fr={DICT.fr.getUpdates} /> <Arrow dir="out" />
            </a>
            <button
              ref={button}
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
              <span className="menu-btn__lines" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* data-lenis-prevent: wheel events over the open menu are not turned into page scrolling */}
        <div id="menu" ref={panel} className="menu" hidden={!open} data-lenis-prevent>
          <nav aria-label={tr('Main (mobile)', 'Principale (mobile)')} className="wrap">
            <ul className="menu__list">
              <li>
                <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
                  <T en={DICT.en.home} fr={DICT.fr.home} />
                </Link>
              </li>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isCurrent(n.href) ? 'page' : undefined}
                    className={n.href === '/ubucon' ? 'menu__ubucon' : undefined}
                  >
                    {n.href === '/ubucon' && <Image src="/partners/ubucon-cameroon.webp" alt="" width={30} height={30} />}
                    {label(n.href, n.label)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="menu__foot">
              <a className="btn btn--blue" href={LINKS.mail(UPDATES_SUBJECT)}>
                <T en={DICT.en.getUpdates} fr={DICT.fr.getUpdates} /> <Arrow dir="out" />
              </a>
              <Prefs className="menu__prefs" />
              <p className="eyebrow"><T en={DICT.en.pastEdition} fr={DICT.fr.pastEdition} /></p>
              <a className="link" href={LINKS.past2026} target="_blank" rel="noreferrer">
                PyCon Cameroon 2026 · Yaoundé
              </a>
              <Link className="link" href="/report/2026">
                <T en="Read the 2026 event report" fr="Lis le bilan de l’édition 2026" /> <Arrow dir="out" />
              </Link>
              <ul className="menu__social">
                {SOCIAL.slice(0, 4).map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.short}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

/** Language and theme share one capsule: a sliding EN/FR thumb, then the day/night switch. */
function Prefs({ className = '' }: { className?: string }) {
  return (
    <div className={`prefs ${className}`}>
      <LangSwitch />
      <span className="prefs__rule" aria-hidden="true" />
      <ThemeToggle />
    </div>
  );
}

function ThemeToggle({ className = '' }: { className?: string }) {
  const { t } = useLang();
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null);
  const sky = `sky-${useId().replace(/:/g, '')}`;

  // The bar and the phone menu each render a toggle: both follow <html data-theme>, whichever was pressed.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem('pycon:theme', next);
      } catch {
        // storage blocked: the switch still works for this visit
      }
    };
    // The page crossfades between themes where the browser can; otherwise it switches at once.
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(apply);
    else apply();
  };

  // The icon is the Wouri at day or night: the sun sets below the waterline and the moon rises. CSS keys off <html data-theme>.
  return (
    <button
      type="button"
      className={`theme ${className}`}
      onClick={toggle}
      aria-label={theme === 'dark' ? t.themeLight : t.themeDark}
      title={theme === 'dark' ? t.themeLight : t.themeDark}
    >
      <svg className="theme__icon" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <clipPath id={sky}>
            <rect x="0" y="0" width="24" height="16.2" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${sky})`}>
          <g className="theme__sun">
            <circle cx="12" cy="12" r="3.9" />
            <path className="theme__rays" d="M12 4.6V3M6.75 6.75 5.6 5.6M17.25 6.75 18.4 5.6M4.6 12H3M21 12h-1.6" />
          </g>
          <path className="theme__moon" d="M14.6 6.2a5 5 0 1 0 2.9 7.1 4.1 4.1 0 0 1-2.9-7.1Z" />
          <path className="theme__star" d="M18.6 3.4v2.2M17.5 4.5h2.2" />
        </g>
        <path d="M3 16.5h18" />
        <path className="theme__water" d="M7 20h10" />
      </svg>
    </button>
  );
}

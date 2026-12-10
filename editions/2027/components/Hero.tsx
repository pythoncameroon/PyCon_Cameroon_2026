'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import Image from 'next/image';
import Link from './LangLink';
import { useRef } from 'react';
import { DICT, useLang } from '../lib/i18n';
import { T, Brief } from './T';
import { LINKS, SITE } from '../lib/site';
import { HxOut, Icons } from './HxIcons';

gsap.registerPlugin(useGSAP);

/* The "Woven in Douala" hero, drawn from the 1440 frame of the design. */

export default function Hero() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.05 });
      tl.from(q('.hx__statue'), { yPercent: 6, autoAlpha: 0, duration: 1.6 }, 0)
        .from(q('.hx__line'), { yPercent: 40, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.15)
        .from(q('.hx__year'), { y: -18, autoAlpha: 0, duration: 1 }, 0.35)
        .from(q('.hx__tag'), { y: -40, rotate: '+=10', autoAlpha: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.12 }, 0.5)
        .from(q('.hx__lede, .hx__actions > *'), { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.07 }, 0.55)
        .from(q('.hx__icons'), { autoAlpha: 0, duration: 1.2, stagger: 0.06 }, 0.7);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hx" aria-labelledby="hero-title">
      <div className="hx__frame">
        <Image className="hx__statue" src="/hero/statue-woven.webp" alt={t.hero.statueAlt} width={632} height={1514} priority sizes="(min-width: 1100px) 43vw, 60vw" />

        <Icons at="tl" />
        <Icons at="mr" />
        <Icons at="tt" />
        <Icons at="bl" />

        <p className="hx__year">
          <span>{String(SITE.year).slice(0, 2)}</span>
          <span>{String(SITE.year).slice(2)}</span>
        </p>

        <p className="hx__tag hx__tag--edition"><T en={DICT.en.hero.edition} fr={DICT.fr.hero.edition} /></p>

        {SITE.dates && (
          <p className="hx__tag hx__tag--date">
            <time dateTime={SITE.dates.start}>
              <span className="sr-only">
                <T v={SITE.dates.label} />, {SITE.city}
              </span>
              <span aria-hidden="true">
                <span><T v={SITE.dates.short} /></span>
                <span className="hx__city">{SITE.city}</span>
              </span>
            </time>
          </p>
        )}

        <h1 className="hx__title" id="hero-title">
          <span className="hx__line hx__line--1"><T en={DICT.en.hero.title[0]} fr={DICT.fr.hero.title[0]} /></span> <span className="hx__line hx__line--2 hx__sun"><T en={DICT.en.hero.title[1]} fr={DICT.fr.hero.title[1]} /></span>{' '}
          <span className="hx__line hx__line--3"><T en={DICT.en.hero.title[2]} fr={DICT.fr.hero.title[2]} /></span> <span className="hx__line hx__line--4 hx__sun"><T en={DICT.en.hero.title[3]} fr={DICT.fr.hero.title[3]} /></span>
        </h1>

        <p className="hx__lede"><Brief v={{ en: DICT.en.hero.tagline, fr: DICT.fr.hero.tagline }} keep={3} /></p>

        <div className="hx__actions">
          <Link className="hx__btn hx__btn--sun" href="/about">
            <T en={DICT.en.hero.aboutCta} fr={DICT.fr.hero.aboutCta} /> <HxOut />
          </Link>
          <a className="hx__btn hx__btn--line" href={LINKS.past2026} target="_blank" rel="noreferrer">
            <T en={DICT.en.hero.reportCta} fr={DICT.fr.hero.reportCta} /> <HxOut />
          </a>
        </div>
      </div>
    </section>
  );
}

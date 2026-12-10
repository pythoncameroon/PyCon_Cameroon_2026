'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from './LangLink';
import { useRef } from 'react';
import { PHOTOS } from '../content/edition2026';
import SponsorsThanks from './SponsorsThanks';
import { LINKS, SITE, STATUS, UPDATES_SUBJECT } from '../lib/site';
import { Out, Title, Weave } from './Weave';
import { T, type L } from './T';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * Every section after the hero speaks the hero's language: whole fields of its colours
 * (Wouri blue, paper, night navy, sun), the two-tone Inter Black title, paper stickers turned
 * at an angle with the same dropped shadow, the designer's icon rows at the edges, and the
 * hero's two buttons. Fields alternate so no two neighbours share a ground or a layout.
 */

const EXPECT: { word: L; body: L; photo: (typeof PHOTOS)[keyof typeof PHOTOS] }[] = [
  {
    word: { en: 'Inspiring talks.', fr: 'Des conférences qui inspirent.' },
    body: {
      en: 'From beginner to expert: web, data science, machine learning, DevOps and Python itself, chosen through an open call for proposals.',
      fr: 'Du débutant à l’expert : web, science des données, machine learning, DevOps et Python lui-même, sélectionnées via un appel à propositions ouvert.',
    },
    photo: PHOTOS.hall,
  },
  {
    word: { en: 'Hands-on workshops.', fr: 'Des ateliers pratiques.' },
    body: {
      en: 'Learn by doing. Bring a laptop, build something real and leave with code that runs on your machine.',
      fr: 'Apprends en faisant. Apporte ton ordinateur, construis quelque chose de concret et repars avec du code qui tourne sur ta machine.',
    },
    photo: PHOTOS.laptops,
  },
  {
    word: { en: 'People to build with.', fr: 'Des gens avec qui construire.' },
    body: {
      en: 'Meet fellow Pythonistas, future colleagues and collaborators from Douala, Yaoundé, Buea and across the continent.',
      fr: 'Rencontre d’autres Pythonistas, tes futurs collègues et collaborateurs, venus de Douala, Yaoundé, Buea et de tout le continent.',
    },
    photo: PHOTOS.friends,
  },
  {
    word: { en: 'Moments to remember.', fr: 'Des moments inoubliables.' },
    body: {
      en: 'Lightning talks, sprints, live art and evenings in the city make PyCon Cameroon more than a conference.',
      fr: 'Lightning talks, sprints, art en direct et soirées en ville font de PyCon Cameroon bien plus qu’une conférence.',
    },
    photo: PHOTOS.graffiti,
  },
];

const THEMES: L[] = [
  { en: 'Machine learning & AI', fr: 'Machine learning & IA' },
  { en: 'Web & Django', fr: 'Web & Django' },
  { en: 'Data & science', fr: 'Données & science' },
  { en: 'DevOps & cloud', fr: 'DevOps & cloud' },
  { en: 'Python core', fr: 'Cœur de Python' },
  { en: 'Open source', fr: 'Open source' },
  { en: 'IoT & hardware', fr: 'IoT & matériel' },
  { en: 'Education', fr: 'Éducation' },
  { en: 'Security', fr: 'Sécurité' },
  { en: 'Python in African industry', fr: 'Python dans l’industrie africaine' },
];

/** A drifting row, doubled so the scroll never shows its end; the copy is hidden from assistive tech. */
function Drift({ items, dir, className = '' }: { items: readonly L[]; dir: 'left' | 'right'; className?: string }) {
  return (
    <ul className={`wv-drift__row ${className}`.trim()} data-drift={dir}>
      {[...items, ...items].map((n, i) => (
        <li key={`${n.en}-${i}`} aria-hidden={i >= items.length || undefined}>
          <T v={n} />
        </li>
      ))}
    </ul>
  );
}

export default function HomeSections() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const q = gsap.utils.selector(root);
      
      // On wide screens, the photo sequence moves sideways as one editorial strip.
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1100px) and (min-height: 680px)', () => {
        const section = q('.expect')[0] as HTMLElement | undefined;
        const track = q('.expect__track')[0] as HTMLElement | undefined;
        if (!section || !track) return;
        section.classList.add('is-travelling');
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
        return () => section.classList.remove('is-travelling');
      });

      // On phones the same photos travel left as the page is scrolled down: the section holds still
      // (heading included) while the photos pass, then the page carries on. Without motion it is a strip to swipe.
      mm.add('(max-width: 600px)', () => {
        const section = q('.expect')[0] as HTMLElement | undefined;
        const track = q('.expect__track')[0] as HTMLElement | undefined;
        const panels = q('.expect__panel');
        if (!section || !track || !panels.length) return;
        section.classList.add('is-swiping');
        const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
        gsap.to(panels, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.4, invalidateOnRefresh: true },
        });
        // The strip reads as something to swipe, so a sideways drag moves it too: it advances the page
        // scroll by the same distance, which is what moves the photos. Vertical drags stay native (pan-y).
        let id = -1;
        let lastX = 0;
        let v = 0;
        const glide = () => {
          v *= 0.94;
          if (Math.abs(v) < 0.4) return gsap.ticker.remove(glide);
          window.scrollBy(0, v);
        };
        const down = (e: PointerEvent) => {
          if (e.pointerType === 'mouse') return;
          gsap.ticker.remove(glide);
          id = e.pointerId;
          lastX = e.clientX;
          v = 0;
        };
        const move = (e: PointerEvent) => {
          if (e.pointerId !== id) return;
          v = lastX - e.clientX;
          lastX = e.clientX;
          window.scrollBy(0, v);
        };
        const up = (e: PointerEvent) => {
          if (e.pointerId !== id) return;
          id = -1;
          if (e.type === 'pointerup' && Math.abs(v) > 2) gsap.ticker.add(glide);
        };
        track.addEventListener('pointerdown', down);
        track.addEventListener('pointermove', move);
        track.addEventListener('pointerup', up);
        track.addEventListener('pointercancel', up);
        return () => {
          gsap.ticker.remove(glide);
          track.removeEventListener('pointerdown', down);
          track.removeEventListener('pointermove', move);
          track.removeEventListener('pointerup', up);
          track.removeEventListener('pointercancel', up);
          section.classList.remove('is-swiping');
        };
      });

    },
    { scope: root },
  );

  return (
    <div ref={root}>
      {/* ——— speakers and sponsors: both calls are announced soon ——— */}
      <section className="sec keynotes f-river" aria-labelledby="kn-title">
        <Weave className="wv-corner wv-corner--tr" />
        <div className="wrap">
          <header className="split-head">
            <p className="split-head__text" data-rise>
              <T
                en={`PyCon Cameroon ${SITE.year} takes place in ${SITE.city} from 26 to 28 August. The call for speakers and the call for sponsors are both announced here soon.`}
                fr={`PyCon Cameroon ${SITE.year} a lieu à ${SITE.city} du 26 au 28 août. L’appel à intervenants et l’appel à sponsors seront annoncés ici bientôt.`}
              />
            </p>
            <Title
              id="kn-title"
              lead={<T en={`The ${SITE.year} calls`} fr={`Les appels ${SITE.year}`} />}
              main={<T en="open soon." fr="ouvrent bientôt." />}
              className="split-head__title"
            />
          </header>
          <ul className="soon" data-rise>
            <li>
              <Link href="/speakers">
                <span className="soon__what"><T en="Speakers" fr="Intervenants" /></span>
                <span className="soon__state">
                  {STATUS.cfp === 'open'
                    ? <T en="The call for speakers is open" fr="L’appel à intervenants est ouvert" />
                    : <T en="Call for speakers announced soon" fr="Appel à intervenants annoncé bientôt" />}
                </span>
                <Out />
              </Link>
            </li>
            <li>
              <Link href="/sponsors">
                <span className="soon__what"><T en="Sponsors" fr="Sponsors" /></span>
                <span className="soon__state"><T en="Call for sponsors launching soon" fr="Appel à sponsors lancé bientôt" /></span>
                <Out />
              </Link>
            </li>
          </ul>
          <a className="wv-btn wv-btn--sun sec__cta" href={LINKS.mail(UPDATES_SUBJECT)} data-rise>
            <T en="Sign up for updates" fr="Inscris-toi pour être prévenu" /> <Out />
          </a>
        </div>
      </section>

      {/* ——— what to expect: four moments, travelling sideways on desktop ——— */}
      <section className="expect f-river" aria-labelledby="ex-title">
        <div className="expect__track">
          <header className="expect__intro">
            <Weave accent />
            <Title id="ex-title" lead={<T en="What to" fr="À quoi" />} main={<T en="expect." fr="t’attendre." />} />
            <p className="expect__lede">
              <T
                en="Photos from PyCon Cameroon 2026 in Yaoundé. Douala raises the bar."
                fr="Photos de PyCon Cameroon 2026 à Yaoundé. Douala place la barre plus haut."
              />
            </p>
          </header>
          {EXPECT.map((e, i) => (
            <article key={e.word.en} className={`expect__panel expect__panel--${i % 2 ? 'b' : 'a'}`}>
              <div className="expect__photo">
                <Image src={e.photo.src} alt={e.photo.alt} fill sizes="(min-width: 960px) 40vw, 90vw" />
              </div>
              <h3 className="expect__word">
                <T v={e.word} />
              </h3>
              <p className="expect__body">
                <T v={e.body} />
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ——— the 2026 sponsors by tier, as on the Sponsors page ——— */}
      <SponsorsThanks />

      {/* ——— themes ——— */}
      <section className="sec themes f-paper" aria-labelledby="th-title">
        <Weave className="wv-corner wv-corner--tr" />
        <div className="wrap themes__head">
          <Title id="th-title" lead={<T en="Themes for" fr="Des thèmes pour" />} main={<T en="your talk." fr="ta conférence." />} />
          <p className="themes__note" data-rise>
            <T
              en={<>The call for proposals is {STATUS.cfp === 'open' ? 'open now' : 'opening soon'}. Final tracks are set with it.</>}
              fr={
                <>
                  L’appel à propositions {STATUS.cfp === 'open' ? 'est ouvert' : 'ouvre bientôt'}. Les thématiques définitives
                  seront fixées en même temps.
                </>
              }
            />
          </p>
        </div>
        <div className="wv-drift wv-drift--themes">
          <Drift items={THEMES.slice(0, 5)} dir="left" className="wv-drift__row--ink" />
          <Drift items={THEMES.slice(5)} dir="right" className="wv-drift__row--tone" />
        </div>
        <div className="wrap themes__foot">
          <Link className="wv-btn wv-btn--line" href="/speakers#cfp" data-rise>
            <T en="How to propose a talk" fr="Comment proposer une conférence" /> <Out />
          </Link>
        </div>
      </section>
    </div>
  );
}

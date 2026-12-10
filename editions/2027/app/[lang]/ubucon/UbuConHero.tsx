'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useRef } from 'react';
import { Arrow } from '../../../components/Mark';
import { T } from '../../../components/T';
import { SITE } from '../../../lib/site';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * UbuCon hero: the two-tone title and the facts on the left; on the right the woven statue rises from the
 * bottom edge in front of one thin ring (Ubuntu's circle of friends), with the UbuCon emblem as a paper sticker.
 * One opening sequence, then the statue drifts gently with the scroll. Everything is visible without JS.
 */
export default function UbuConHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ defaults: { ease: 'expo.out' }, delay: 0.05 })
        .from(q('.ubx-line'), { yPercent: 105, duration: 1.1, stagger: 0.1 }, 0)
        .fromTo(q('.ubx-ring__circle'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power3.inOut' }, 0.1)
        .from(q('.ubx-statue'), { yPercent: 8, autoAlpha: 0, duration: 1.5 }, 0.15)
        .from(q('.ubx-ring__node'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2)' }, 1.2)
        .from(q('.ubx-lede, .ubx-meta, .ubx-actions'), { y: 16, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.45)
        .from(q('.ubx-emblem'), { y: -36, rotate: 8, autoAlpha: 0, duration: 1, ease: 'back.out(1.5)' }, 0.75);

      gsap.to(q('.ubx-statue'), {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="ubx" aria-labelledby="ubu-title">
      <div className="ubx__in">
        <div className="ubx__copy">
          <h1 id="ubu-title" className="ubx-title">
            <span className="ubx-mask">
              <span className="ubx-line">UbuCon</span>
            </span>
            <span className="ubx-mask ubx-mask--sun">
              <span className="ubx-line">
                Cameroon<span className="ubx-period">.</span>
              </span>
            </span>
          </h1>
          <p className="ubx-lede">
            <T
              en="A celebration of Ubuntu and open source, back in 2027 with PyCon Cameroon in Douala."
              fr="Une célébration d’Ubuntu et de l’open source, de retour en 2027 avec PyCon Cameroon à Douala."
            />
          </p>
          <p className="ubx-meta">
            Douala
            <span className="ubx-meta__dot" aria-hidden="true" />
            {SITE.dates ? <T v={SITE.dates.label} /> : SITE.year}
          </p>
          <div className="ubx-actions">
            <a className="ubx-btn" href="#ubu-schedule">
              <T en="2027 programme" fr="Programme 2027" /> <Arrow />
            </a>
            <a className="ubx-link" href="#ubu-about-title">
              <T en="What is UbuCon?" fr="Qu’est-ce qu’UbuCon ?" />
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="ubx__stage" aria-hidden="true">
          <svg className="ubx-ring" viewBox="0 0 400 400">
            <circle className="ubx-ring__circle" cx="200" cy="200" r="190" pathLength={1} />
            <circle className="ubx-ring__node" cx="365" cy="105" r="9" />
          </svg>
          <Image
            className="ubx-statue"
            src="/hero/statue-woven.webp"
            alt=""
            width={632}
            height={1514}
            priority
            sizes="(min-width: 960px) 26vw, 46vw"
          />
          <span className="ubx-emblem">
            <Image src="/ubuntu-cameroon/ubucon.svg" alt="" width={200} height={200} priority />
          </span>
        </div>
      </div>
    </section>
  );
}

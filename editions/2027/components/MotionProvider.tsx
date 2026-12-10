'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { stripLang } from '../lib/locale';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

/**
 * One place for motion. Smooth scrolling (Lenis) drives ScrollTrigger; elements opt in with
 * attributes. Everything is visible without JavaScript, and nothing moves for visitors who
 * ask for reduced motion.
 *   data-hero / data-hero-line   the opening of a page, played once on load
 *   data-reveal                  rises in when scrolled into view
 *   data-stagger                 its direct children rise in one after another (a child with its own
 *                                data-stagger or data-pop is left to that)
 *   data-pop                     a small badge that springs in when scrolled into view
 *   data-parallax                its <img> drifts slightly against the scroll
 */
export default function MotionProvider() {
  const pathname = stripLang(usePathname());
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ duration: 1.1, anchors: { offset: -80 } });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // after a language switch the page is put back on the same content (lib/i18n): follow it, do not glide there
    const follow = () => l.scrollTo(window.scrollY, { immediate: true, force: true });
    window.addEventListener('pycon:lang', follow);
    return () => {
      window.removeEventListener('pycon:lang', follow);
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hash = window.location.hash.slice(1);
    let target: HTMLElement | null = null;
    if (hash) {
      try {
        target = document.getElementById(decodeURIComponent(hash));
      } catch {
        target = null;
      }
    }
    if (target) lenis.current?.scrollTo(target, { offset: -80, immediate: true });
    else lenis.current?.scrollTo(0, { immediate: true });
    document.documentElement.classList.add('motion-ready');

    const ctx = gsap.context(() => {
      const ease = 'expo.out';
      const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]');
      const hero = gsap.utils.toArray<HTMLElement>('[data-hero]');
      const tl = gsap.timeline({ defaults: { ease } });
      // y: 0 on both ends — GSAP would otherwise read the CSS start offset as a pixel shift and keep it
      if (lines.length) tl.fromTo(lines, { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: 1.1, stagger: 0.09 }, 0.05);
      if (hero.length) tl.fromTo(hero, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07 }, 0.25);

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 32,
          duration: 1,
          ease,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
        // a child that has its own motion (a nested list, a badge) is left to it
        const parts = [...el.children].filter((child) => !child.matches('[data-stagger], [data-pop]'));
        if (!parts.length) return;
        gsap.from(parts, {
          autoAlpha: 0,
          y: 24,
          duration: 0.9,
          ease,
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-pop]').forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          scale: 0.6,
          rotation: -18,
          duration: 0.8,
          ease: 'back.out(2)',
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const img = el.querySelector('img');
        if (!img) return;
        gsap.set(img, { scale: 1.12 });
        gsap.fromTo(
          img,
          { yPercent: -5 },
          { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
      });
    });

    // fonts and images can shift the page after load; measure again once they settle
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

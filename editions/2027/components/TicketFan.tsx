'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { T, type L } from './T';

/*
 * The tickets page cover: the three ticket designs (public/tickets/, from the team's Frame 2 artwork)
 * held as a fanned stack in perspective. The stack leans toward the pointer, and a click or tap on a ticket
 * pulls it out and lays it on top. Without script it is the same stack, still.
 * Styles live in app/guide.css under .ticket-fan.
 */

export type Ticket = { id: string; src: string; name: L; about: L };

/** The three rates, in the order they go on sale. Shared with TicketHand on the same page. */
export const TICKETS: Ticket[] = [
  {
    id: 'early',
    src: '/tickets/early-bird.webp',
    name: { en: 'Early bird', fr: 'Early bird' },
    about: { en: 'The first tickets sold, for those who book early.', fr: 'Les premiers billets vendus, pour celles et ceux qui réservent tôt.' },
  },
  {
    id: 'normal',
    src: '/tickets/normal-rate.webp',
    name: { en: 'Normal rate', fr: 'Tarif normal' },
    about: { en: 'The standard ticket, sold once the early bird tickets are gone.', fr: 'Le billet standard, vendu une fois les billets early bird épuisés.' },
  },
  {
    id: 'onsite',
    src: '/tickets/on-site.webp',
    name: { en: 'On site', fr: 'Sur place' },
    about: { en: 'Bought at the door, at the venue in Douala.', fr: 'Acheté à l’entrée, sur le lieu de la conférence à Douala.' },
  },
];

/* Where each place in the stack sits, from the top ticket (0) to the bottom one (2). Percentages are of
 * the ticket's own size; the depth gap is wide enough that a ticket never passes through another. */
const SLOTS = [
  'translate3d(-5%, 84%, 120px) rotateZ(4deg)',
  'translate3d(1%, 0%, 60px) rotateZ(-3deg)',
  'translate3d(6%, -84%, 0px) rotateZ(-9deg)',
];
/* The arc a ticket takes when it is pulled to the top: out to the side and forward, clear of the others. */
const LIFT = 'translate3d(52%, 18%, 200px) rotateZ(14deg)';

/* The lean the whole stack keeps at rest, and how far the pointer can add to it. */
const REST = { x: 14, y: -20 };
const REACH = 9;

export function TicketFan({ caption }: { caption: L }) {
  // order[0] is the ticket on top.
  const [order, setOrder] = useState(['early', 'normal', 'onsite']);
  const rig = useRef<HTMLDivElement>(null);
  const cards = useRef(new Map<string, HTMLButtonElement>());
  const still = useRef(false);

  // Lean toward the pointer. The target is eased each frame and written straight to the rig's transform.
  useEffect(() => {
    const el = rig.current;
    const stage = el?.parentElement;
    if (!el || !stage) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    still.current = reduce.matches;
    if (reduce.matches || !fine.matches) return;

    let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
    const draw = () => {
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      el.style.transform = `rotateX(${REST.x - y * REACH}deg) rotateY(${REST.y + x * REACH}deg)`;
      el.style.setProperty('--sheen', `${50 + x * 40}%`);
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const move = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1));
      wake();
    };
    const leave = () => { tx = 0; ty = 0; wake(); };
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);
    return () => {
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Pause the idle float while the cover is off screen.
  useEffect(() => {
    const stage = rig.current?.parentElement;
    if (!stage) return;
    const seen = new IntersectionObserver(([entry]) => {
      stage.dataset.idle = entry.isIntersecting ? 'on' : 'off';
    });
    seen.observe(stage);
    return () => seen.disconnect();
  }, []);

  const bringToTop = (id: string) => {
    const from = order.indexOf(id);
    if (from === 0) {
      // The top ticket goes to the bottom, so a tap on the stack always shows a new ticket.
      setOrder([...order.slice(1), id]);
      return;
    }
    const card = cards.current.get(id);
    if (card && !still.current) {
      // Pull it out along an arc, so it never cuts through the tickets above it.
      card.animate(
        [{ transform: SLOTS[from] }, { transform: LIFT, offset: 0.45 }, { transform: SLOTS[0] }],
        { duration: 720, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
    }
    setOrder([id, ...order.filter((other) => other !== id)]);
  };

  return (
    <figure className="ticket-fan">
      <div className="ticket-fan__stage" data-idle="on">
        <div className="ticket-fan__rig" ref={rig} style={{ transform: `rotateX(${REST.x}deg) rotateY(${REST.y}deg)` }}>
          {TICKETS.map((ticket, index) => {
            const place = order.indexOf(ticket.id);
            return (
              <button
                key={ticket.id}
                type="button"
                className="ticket-fan__ticket"
                data-top={place === 0 || undefined}
                ref={(node) => {
                  if (node) cards.current.set(ticket.id, node);
                  else cards.current.delete(ticket.id);
                }}
                style={{ transform: SLOTS[place], zIndex: 3 - place, '--deal': index } as CSSProperties}
                onClick={() => bringToTop(ticket.id)}
              >
                <span className="ticket-fan__float">
                  <span className="ticket-fan__card">
                    <Image src={ticket.src} alt="" width={900} height={260} priority sizes="(min-width: 960px) 40vw, 92vw" />
                  </span>
                </span>
                <span className="sr-only">
                  {place === 0 ? (
                    <T en={`${ticket.name.en} ticket, on top. Send it to the bottom`} fr={`Billet ${ticket.name.fr}, au-dessus. Le remettre en dessous`} />
                  ) : (
                    <T en={`Put the ${ticket.name.en} ticket on top`} fr={`Mettre le billet ${ticket.name.fr} au-dessus`} />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <figcaption><T v={caption} /></figcaption>
    </figure>
  );
}

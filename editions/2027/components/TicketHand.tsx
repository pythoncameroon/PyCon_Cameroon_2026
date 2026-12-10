'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { Icon } from './GuideIcons';
import { T } from './T';
import { TICKETS } from './TicketFan';

/*
 * The three tickets held in one hand, as in the team's Frame 2 artwork: gripped by their QR ends and
 * fanned out, Early bird to the upper left, Normal rate upright, On site to the right. Picking one brings it
 * to the front, lifted out of the hand, and shows what that rate is. Prices are not set yet, so every rate
 * says so. Styles live in app/guide.css under .ticket-hand.
 */

/* Each ticket's turn around the grip, in the Frame 2 angles. */
const TURNS = [47, 83, 152];

export function TicketHand() {
  const [picked, setPicked] = useState(TICKETS[1].id);
  const ticket = TICKETS.find((t) => t.id === picked) ?? TICKETS[0];

  return (
    <div className="ticket-hand">
      <div className="ticket-hand__fan">
        {TICKETS.map((t, index) => (
          <button
            key={t.id}
            type="button"
            className="ticket-hand__ticket"
            aria-pressed={t.id === picked}
            data-picked={t.id === picked || undefined}
            style={{ '--turn': `${TURNS[index]}deg` } as CSSProperties}
            onClick={() => setPicked(t.id)}
          >
            <Image src={t.src} alt="" width={900} height={260} loading="eager" sizes="(min-width: 900px) 300px, 60vw" />
            <span className="sr-only"><T v={t.name} /></span>
          </button>
        ))}
      </div>

      <div className="ticket-hand__info" aria-live="polite">
        <div key={ticket.id} className="ticket-hand__text">
          <p className="ticket-hand__name"><T v={ticket.name} /></p>
          <p className="ticket-hand__about"><T v={ticket.about} /></p>
          <p className="ticket-hand__status">
            <Icon name="clock" />
            <T en="Not on sale yet. The price is published when sales open." fr="Pas encore en vente. Le prix sera publié à l’ouverture des ventes." />
          </p>
        </div>
      </div>
    </div>
  );
}

'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { useTr } from '../lib/i18n';
import { T, type L } from './T';

export type SpeakerSession = { title: string; kind: L; day: L; time: string; room?: string; lang: string; description?: L };
export type SpeakerEntry = { name: string; photo?: string; role: string; talk: string; topics: L[]; sessions: SpeakerSession[] };

const LANG: Record<string, L> = {
  EN: { en: 'English', fr: 'Anglais' },
  FR: { en: 'French', fr: 'Français' },
  'EN / FR': { en: 'English and French', fr: 'Anglais et français' },
  'FR / EN': { en: 'French and English', fr: 'Français et anglais' },
};

/**
 * Everyone who spoke, as a wall of portraits. A portrait opens a sheet with what the page knows about
 * that person: their role, their topics and each session they gave, with its day, time, room and summary.
 * The sheet is a native <dialog>: Escape, the backdrop and the close button all dismiss it, and focus
 * returns to the portrait that opened it.
 */
export default function SpeakerWall({ speakers }: { speakers: SpeakerEntry[] }) {
  const tr = useTr();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<SpeakerEntry | null>(null);

  const show = (speaker: SpeakerEntry) => {
    setOpen(speaker);
    // the sheet's content is rendered before it is shown, so it never opens empty
    requestAnimationFrame(() => dialog.current?.showModal());
  };

  return (
    <>
      <ul className="speaker-wall">
        {speakers.map((speaker) => (
          <li key={speaker.name}>
            <button type="button" className="speaker-card" onClick={() => show(speaker)} aria-haspopup="dialog">
              <span className="speaker-card__photo">
                {speaker.photo ? (
                  <Image src={speaker.photo} alt="" width={400} height={400} sizes="(min-width: 1200px) 230px, (min-width: 600px) 30vw, 46vw" />
                ) : (
                  <span className="speaker-card__blank" aria-hidden="true">{speaker.name.charAt(0)}</span>
                )}
                <span className="speaker-card__more" aria-hidden="true" />
              </span>
              <span className="speaker-card__name">{speaker.name}</span>
              {speaker.talk && <span className="speaker-card__talk">{speaker.talk}</span>}
              {speaker.topics[0] && <span className="speaker-card__topic"><T v={speaker.topics[0]} /></span>}
              <span className="sr-only"><T en="Open details" fr="Ouvrir les détails" /></span>
            </button>
          </li>
        ))}
      </ul>

      {/* data-lenis-prevent: scrolling inside the sheet does not scroll the page behind it */}
      <dialog
        ref={dialog}
        className="speaker-sheet"
        aria-labelledby="speaker-sheet-name"
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        onClose={() => setOpen(null)}
      >
        {open && (
          <div className="speaker-sheet__in">
            <button type="button" className="speaker-sheet__close" onClick={() => dialog.current?.close()} aria-label={tr('Close', 'Fermer')}>
              <span aria-hidden="true" />
            </button>
            <div className="speaker-sheet__photo">
              {open.photo ? (
                <Image src={open.photo} alt="" width={600} height={600} sizes="(min-width: 700px) 240px, 40vw" />
              ) : (
                <span className="speaker-card__blank" aria-hidden="true">{open.name.charAt(0)}</span>
              )}
            </div>
            <div className="speaker-sheet__body">
              <p className="speaker-sheet__eyebrow mono"><T en="Speaker · PyCon Cameroon 2026" fr="Intervenant·e · PyCon Cameroon 2026" /></p>
              <h3 className="speaker-sheet__name" id="speaker-sheet-name">{open.name}</h3>
              {open.role && <p className="speaker-sheet__role">{open.role}</p>}
              {open.topics.length > 0 && (
                <ul className="speaker-sheet__topics">
                  {open.topics.map((topic) => (
                    <li key={topic.en}><T v={topic} /></li>
                  ))}
                </ul>
              )}

              {open.sessions.length > 0 ? (
                <ul className="speaker-sheet__sessions">
                  {open.sessions.map((session) => (
                    <li key={`${session.day.en}-${session.time}-${session.title}`}>
                      <p className="speaker-sheet__kind mono"><T v={session.kind} /></p>
                      <h4>{session.title}</h4>
                      <dl>
                        <div><dt><T en="When" fr="Quand" /></dt><dd><T v={session.day} />{session.time && ` · ${session.time}`}</dd></div>
                        {session.room && <div><dt><T en="Room" fr="Salle" /></dt><dd>{session.room}</dd></div>}
                        <div><dt><T en="Language" fr="Langue" /></dt><dd>{LANG[session.lang] ? <T v={LANG[session.lang]} /> : session.lang}</dd></div>
                      </dl>
                      {session.description && <p className="speaker-sheet__about"><T v={session.description} /></p>}
                    </li>
                  ))}
                </ul>
              ) : (
                open.talk && (
                  <div className="speaker-sheet__sessions">
                    <p className="speaker-sheet__kind mono"><T en="Talk" fr="Conférence" /></p>
                    <h4>{open.talk}</h4>
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

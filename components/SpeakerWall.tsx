'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent } from 'react';
import { SPEAKERS, SPEAKER_PHOTOS_2026, nameKey, speakerPhoto, type Speaker } from '../content/speakers2026';
import { DAYS, duration, type Session } from '../content/schedule2026';
import { Arrow } from './Mark';
import { Weave } from './Weave';
import { T } from './T';
import { useTr } from '../lib/i18n';

const complete = (value: string) => value && !value.trim().endsWith('…');
const SORTED = [...SPEAKERS].sort((a, b) => a.name.localeCompare(b.name));

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

/** "#speaker-daniele-procida": a shareable link that opens this speaker's sheet. */
const slug = (name: string) =>
  `speaker-${name.toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

/** Schedule names are sometimes shorter or longer than the speaker list's, so match on either prefix. */
const sameName = (a: string, b: string) => {
  const x = nameKey(a);
  const y = nameKey(b);
  return Boolean(x && y) && (x === y || x.startsWith(y) || y.startsWith(x));
};

const LANGUAGES: Record<string, [string, string]> = {
  EN: ['English', 'Anglais'],
  FR: ['French', 'Français'],
  'EN / FR': ['English and French', 'Anglais et français'],
  'FR / EN': ['French and English', 'Français et anglais'],
};
const language = (code: string): [string, string] => LANGUAGES[code] ?? [code, code];

const KINDS_FR: Record<string, string> = { talk: 'conférence', workshop: 'atelier', keynote: 'keynote', panel: 'panel', lightning: 'lightning talk' };
const kindFr = (kind: string) => KINDS_FR[kind] ?? kind;

/** "Day 2" → "Jour 2". */
const dayFr = (label: string) => label.replace(/^Day\b/, 'Jour');

const WEEKDAYS: Record<string, string> = {
  Monday: 'lundi', Tuesday: 'mardi', Wednesday: 'mercredi', Thursday: 'jeudi', Friday: 'vendredi', Saturday: 'samedi', Sunday: 'dimanche',
};
const MONTHS: Record<string, string> = {
  January: 'janvier', February: 'février', March: 'mars', April: 'avril', May: 'mai', June: 'juin',
  July: 'juillet', August: 'août', September: 'septembre', October: 'octobre', November: 'novembre', December: 'décembre',
};
/** "Friday, September 18, 2026" → "vendredi 18 septembre 2026"; anything else is returned unchanged. */
const dateFr = (date: string) => {
  const m = date.match(/^(\w+), (\w+) (\d{1,2}), (\d{4})$/);
  if (!m || !WEEKDAYS[m[1]] || !MONTHS[m[2]]) return date;
  return `${WEEKDAYS[m[1]]} ${m[3]} ${MONTHS[m[2]]} ${m[4]}`;
};

/** French copy for descriptions and topics may be added to the schedule; fall back to English until it is. */
type SessionFr = Session & { descriptionFr?: string; topicFr?: string };

type SpeakerSession = SessionFr & { key: string; day: string; date: string; others: string[] };

const SESSIONS = new Map<string, SpeakerSession[]>(
  SORTED.map((speaker) => [
    speaker.name,
    DAYS.flatMap((day) =>
      day.slots.flatMap((slot, slotIndex) =>
        slot.type === 'sessions'
          ? slot.sessions.flatMap((session, sessionIndex) => {
              const names = session.speakers ?? (session.speaker ? [session.speaker] : []);
              if (!names.some((name) => sameName(name, speaker.name))) return [];
              return [{
                ...session,
                key: `${day.id}-${slotIndex}-${sessionIndex}`,
                day: day.label,
                date: day.date,
                others: names.filter((name) => !sameName(name, speaker.name)),
              }];
            })
          : [],
      ),
    ),
  ]),
);

const wallIndex = (name: string) => SORTED.findIndex((speaker) => sameName(speaker.name, name));

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d={dir === 'left' ? 'M12.5 4.5 7 10l5.5 5.5' : 'M7.5 4.5 13 10l-5.5 5.5'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Avatar({ name }: { name: string }) {
  const photo = speakerPhoto(name);
  return photo
    ? <Image className="sp-sheet__avatar" src={photo} alt="" width={40} height={40} />
    : <span className="sp-sheet__avatar sp-sheet__avatar--initials" aria-hidden="true">{initials(name)}</span>;
}

export default function SpeakerWall() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const pressedBackdrop = useRef(false);
  const tr = useTr();

  const speaker: Speaker = SORTED[index];
  const sessions = SESSIONS.get(speaker.name) ?? [];
  const shown = sessions.length > 1 ? [sessions[Math.min(active, sessions.length - 1)]] : sessions;
  const photo = SPEAKER_PHOTOS_2026[speaker.name];
  const prev = SORTED[(index - 1 + SORTED.length) % SORTED.length];
  const next = SORTED[(index + 1) % SORTED.length];

  function show(target: number) {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setIndex(target);
    setOpen(true);
  }

  const step = (delta: number) => setIndex((current) => (current + delta + SORTED.length) % SORTED.length);
  const close = () => dialogRef.current?.close();

  // A shared link (#speaker-…) opens that speaker's sheet, on arrival or when the hash changes in place.
  useEffect(() => {
    function openFromHash() {
      const target = SORTED.findIndex((item) => `#${slug(item.name)}` === window.location.hash);
      if (target >= 0) {
        setIndex(target);
        setOpen(true);
      }
    }
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open) return;

    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  // Each speaker opens on their first session.
  useEffect(() => setActive(0), [index]);

  // Keep the address in step with the sheet, and start each speaker at the top.
  useEffect(() => {
    if (!open) return;
    window.history.replaceState(null, '', `#${slug(SORTED[index].name)}`);
    mainRef.current?.scrollTo({ top: 0 });
    dialogRef.current?.scrollTo({ top: 0 });
  }, [open, index]);

  function handleClose() {
    setOpen(false);
    if (window.location.hash.startsWith('#speaker-')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    openerRef.current?.focus({ preventScroll: true });
    openerRef.current = null;
  }

  // Arrow keys inside the session tabs move between sessions, not speakers.
  function handleTabKey(event: ReactKeyboardEvent<HTMLDivElement>) {
    const last = sessions.length - 1;
    let next = active;
    if (event.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    else if (event.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    event.stopPropagation();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function handleKey(event: ReactKeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowRight') step(1);
    else if (event.key === 'ArrowLeft') step(-1);
    else return;
    event.preventDefault();
  }

  // A click that both starts and ends on the backdrop closes the sheet; a text selection dragged out of it does not.
  const onBackdropDown = (event: ReactMouseEvent<HTMLDialogElement>) => {
    pressedBackdrop.current = event.target === event.currentTarget;
  };
  const onBackdropClick = (event: ReactMouseEvent<HTMLDialogElement>) => {
    if (pressedBackdrop.current && event.target === event.currentTarget) close();
    pressedBackdrop.current = false;
  };

  return (
    <div className="wall">
      <ul className="wall__list">
        {SORTED.map((item, itemIndex) => {
          const itemPhoto = SPEAKER_PHOTOS_2026[item.name];

          return (
            <li className="wall-card" id={slug(item.name)} key={item.name} data-reveal>
              <div className={`wall-card__print wall-card__print--${itemIndex % 3}`}>
                <div className={`wall-card__portrait${itemPhoto ? '' : ' wall-card__portrait--placeholder'}`}>
                  {itemPhoto ? (
                    <Image
                      className="wall-card__photo"
                      src={itemPhoto}
                      alt={tr(`Photo of ${item.name}`, `Photo de ${item.name}`)}
                      fill
                      sizes="(min-width: 1060px) 30vw, (min-width: 620px) 46vw, calc(100vw - 40px)"
                    />
                  ) : (
                    <span className="wall-card__monogram" aria-hidden="true">
                      {initials(item.name)}
                    </span>
                  )}
                  <div className="wall-card__portrait-brand" aria-hidden="true">
                    <Weave accent className="wall-card__weave" />
                  </div>
                </div>
              </div>
              <div className="wall-card__text">
                <h3 className="wall-card__name h3">{item.name}</h3>
                {complete(item.role) && <p className="wall-card__role muted">{item.role}</p>}
                {complete(item.talk) && <p className="wall-card__talk serif">“{item.talk}”</p>}
                <span className="wall-card__more" aria-hidden="true">
                  {(SESSIONS.get(item.name)?.length ?? 0) > 1 ? (
                    <T en="Sessions and details" fr="Sessions et détails" />
                  ) : (
                    <T en="Talk details" fr="Détails de l’intervention" />
                  )}
                  <Arrow />
                </span>
              </div>
              <button
                aria-haspopup="dialog"
                aria-label={tr(`Talk details for ${item.name}`, `Détails de l’intervention de ${item.name}`)}
                className="wall-card__hit"
                onClick={() => show(itemIndex)}
                type="button"
              />
            </li>
          );
        })}
      </ul>

      {/* data-lenis-prevent: the wheel scrolls the sheet natively instead of the page behind it */}
      <dialog
        aria-labelledby="sp-sheet-name"
        className="sp-sheet"
        data-lenis-prevent
        onClick={onBackdropClick}
        onClose={handleClose}
        onKeyDown={handleKey}
        onMouseDown={onBackdropDown}
        ref={dialogRef}
      >
        <section className="sp-sheet__person" aria-label={tr(`About ${speaker.name}`, `À propos de ${speaker.name}`)}>

          <div className="sp-sheet__topline">
            <p className="sp-sheet__tag">PyCon Cameroon <span>·</span> 2026</p>
            <p className="sp-sheet__tag sp-sheet__tag--muted">
              {tr(`Speaker ${index + 1} of ${SORTED.length}`, `Intervenant ${index + 1} sur ${SORTED.length}`)}
            </p>
          </div>

          <div className="sp-sheet__stage" key={speaker.name}>
            <div className="sp-sheet__print">
              <div className="sp-sheet__portrait">
                {photo ? (
                  <Image src={photo} alt={tr(`Photo of ${speaker.name}`, `Photo de ${speaker.name}`)} fill sizes="(min-width: 860px) 340px, 112px" />
                ) : (
                  <span className="sp-sheet__monogram" aria-hidden="true">{initials(speaker.name)}</span>
                )}
              </div>
            </div>
            <div className="sp-sheet__who">
              <p className="sp-sheet__tag sp-sheet__tag--sun">{sessions.length > 1
                  ? tr(`Speaker · ${sessions.length} sessions`, `Intervenant · ${sessions.length} sessions`)
                  : tr('Speaker', 'Intervenant')}</p>
              <h2 className="sp-sheet__name" id="sp-sheet-name">{speaker.name}</h2>
              {complete(speaker.role) && <p className="sp-sheet__role">{speaker.role}</p>}
            </div>
          </div>

          <p className="sp-sheet__note">
            <T en="Woven together in Cameroon" fr="Tissé ensemble au Cameroun" />
          </p>
        </section>

        <div className="sp-sheet__main" ref={mainRef}>
          <div className="sp-sheet__bar">
            <p className="sp-sheet__tag sp-sheet__crumb">
              {tr('Speakers', 'Intervenants')} <span>·</span>{' '}
              {sessions.length
                ? tr(
                    [...new Set(sessions.map((session) => session.day))].join(' & '),
                    [...new Set(sessions.map((session) => dayFr(session.day)))].join(' et '),
                  )
                : '2026'}
            </p>
            <div className="sp-sheet__actions">
              <button aria-label={tr(`Previous speaker: ${prev.name}`, `Intervenant précédent : ${prev.name}`)} className="sp-sheet__btn sp-sheet__btn--icon" onClick={() => step(-1)} type="button">
                <Chevron dir="left" />
              </button>
              <button aria-label={tr(`Next speaker: ${next.name}`, `Intervenant suivant : ${next.name}`)} className="sp-sheet__btn sp-sheet__btn--icon" onClick={() => step(1)} type="button">
                <Chevron dir="right" />
              </button>
              <button autoFocus className="sp-sheet__btn sp-sheet__close" onClick={close} type="button">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <T en="Close" fr="Fermer" />
              </button>
            </div>
          </div>

          <div className="sp-sheet__content" key={speaker.name}>
            {sessions.length > 1 && (
              <div aria-label={tr(`Sessions by ${speaker.name}`, `Sessions de ${speaker.name}`)} className="sp-sheet__switch" onKeyDown={handleTabKey} role="tablist">
                {sessions.map((session, sessionIndex) => (
                  <button
                    aria-controls="sp-session-panel"
                    aria-selected={sessionIndex === active}
                    className="sp-sheet__switch-tab"
                    id={`sp-session-tab-${sessionIndex}`}
                    key={session.key}
                    onClick={() => setActive(sessionIndex)}
                    ref={(element) => { tabRefs.current[sessionIndex] = element; }}
                    role="tab"
                    tabIndex={sessionIndex === active ? 0 : -1}
                    type="button"
                  >
                    <span className="sp-sheet__switch-kind">{tr(session.kind, kindFr(session.kind))}</span>
                    <span className="sp-sheet__switch-when">{tr(session.day, dayFr(session.day))}{session.start ? ` · ${session.start}` : ''}</span>
                  </button>
                ))}
              </div>
            )}

            {sessions.length === 0 && complete(speaker.talk) && (
              <article className="sp-session">
                <h3 className="sp-session__title">{speaker.talk}</h3>
                <p className="sp-session__about">
                  <T
                    en="Time and hall for this session are listed in the 2026 programme."
                    fr="L’horaire et la salle de cette session figurent dans le programme 2026."
                  />
                </p>
              </article>
            )}

            {shown.map((session) => (
              <article
                aria-labelledby={sessions.length > 1 ? `sp-session-tab-${active}` : undefined}
                className="sp-session"
                id={sessions.length > 1 ? 'sp-session-panel' : undefined}
                key={session.key}
                role={sessions.length > 1 ? 'tabpanel' : undefined}
              >
                <p className="sp-sheet__tag sp-session__date">
                  PyCon Cameroon <span>·</span> {tr(session.date, dateFr(session.date))} <span>·</span> {tr(session.day, dayFr(session.day))}
                </p>
                <span className={`sp-session__kind sp-session__kind--${session.kind}`}>{tr(session.kind, kindFr(session.kind))}</span>
                <h3 className="sp-session__title">{session.title}</h3>
                {session.description && (
                  <p className="sp-session__about">
                    <T en={session.description} fr={session.descriptionFr ?? session.description} />
                  </p>
                )}

                <section className="sp-session__details" aria-label={tr(`Details for ${session.title}`, `Détails de ${session.title}`)}>
                  <h4 className="sp-session__details-title">
                    <T en="Session details" fr="Détails de la session" />
                  </h4>
                  <dl className="sp-session__facts">
                    <div>
                      <dt><T en="Time" fr="Horaire" /></dt>
                      <dd>
                        {session.start && session.end ? (
                          <><time dateTime={session.start}>{session.start}</time> – <time dateTime={session.end}>{session.end}</time></>
                        ) : <T en="To be announced" fr="À annoncer" />}
                      </dd>
                    </div>
                    {session.start && session.end && (
                      <div>
                        <dt><T en="Duration" fr="Durée" /></dt>
                        <dd>{duration(session.start, session.end)}</dd>
                      </div>
                    )}
                    <div>
                      <dt><T en="Hall" fr="Salle" /></dt>
                      <dd>{session.room ?? <T en="To be announced" fr="À annoncer" />}</dd>
                    </div>
                    <div>
                      <dt><T en="Language" fr="Langue" /></dt>
                      <dd><T en={language(session.lang)[0]} fr={language(session.lang)[1]} /></dd>
                    </div>
                    {session.topic && (
                      <div className="sp-session__fact--wide">
                        <dt><T en="Talk focus" fr="Thème" /></dt>
                        <dd><T en={session.topic} fr={session.topicFr ?? session.topic} /></dd>
                      </div>
                    )}
                  </dl>
                </section>

                {session.others.length > 0 && (
                  <div className="sp-session__with">
                    <p className="sp-sheet__tag sp-session__with-label">{tr('On stage with', 'Sur scène avec')}</p>
                    <ul>
                      {session.others.map((name) => {
                        const target = wallIndex(name);
                        return (
                          <li key={name}>
                            {target >= 0 ? (
                              <button className="sp-session__person" onClick={() => setIndex(target)} type="button">
                                <Avatar name={name} />
                                <span>{name}</span>
                                <Chevron dir="right" />
                              </button>
                            ) : (
                              <span className="sp-session__person">
                                <Avatar name={name} />
                                <span>{name}</span>
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </article>
            ))}

            <p className="sp-sheet__foot">
              <Link className="sp-sheet__programme" href="/agenda">
                <T en="See the full 2026 programme" fr="Voir tout le programme 2026" /> <Arrow />
              </Link>
              <span className="sp-sheet__hint" aria-hidden="true">
                <T en="Use ← → to browse speakers" fr="Utilise ← → pour passer d’un intervenant à l’autre" />
              </span>
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}

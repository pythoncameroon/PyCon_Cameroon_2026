'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent } from 'react';
import { SPEAKERS, SPEAKER_PHOTOS_2026, nameKey, speakerPhoto, type Speaker } from '../content/speakers2026';
import { DAYS, duration, type Session } from '../content/schedule2026';
import { Arrow } from './Mark';
import { Weave } from './Weave';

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

const LANGUAGES: Record<string, string> = { EN: 'English', FR: 'French', 'EN / FR': 'English and French', 'FR / EN': 'French and English' };
const language = (code: string) => LANGUAGES[code] ?? code;

type SpeakerSession = Session & { key: string; day: string; date: string; others: string[] };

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
                      alt={`Photo of ${item.name}`}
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
                  {(SESSIONS.get(item.name)?.length ?? 0) > 1 ? 'Sessions and details' : 'Talk details'}
                  <Arrow />
                </span>
              </div>
              <button
                aria-haspopup="dialog"
                aria-label={`Talk details for ${item.name}`}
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
        <section className="sp-sheet__person" aria-label={`About ${speaker.name}`}>
          <svg className="sp-sheet__threads" viewBox="0 0 600 900" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            <path d="M-80 250C90 120 210 140 300 250s160 130 290 30 160-140 230-80" />
            <path d="M-90 470c140 130 255 136 365 12s185-126 290-20 180 124 285 8" />
            <path d="M-80 690c130-136 255-150 375-28s184 146 296 30 182-134 276-30" />
          </svg>

          <div className="sp-sheet__topline">
            <p className="sp-sheet__tag">PyCon Cameroon <span>·</span> 2026</p>
            <p className="sp-sheet__tag sp-sheet__tag--muted">Speaker {index + 1} of {SORTED.length}</p>
          </div>

          <div className="sp-sheet__stage" key={speaker.name}>
            <div className="sp-sheet__print">
              <div className="sp-sheet__portrait">
                {photo ? (
                  <Image src={photo} alt={`Photo of ${speaker.name}`} fill sizes="(min-width: 860px) 340px, 112px" />
                ) : (
                  <span className="sp-sheet__monogram" aria-hidden="true">{initials(speaker.name)}</span>
                )}
              </div>
            </div>
            <div className="sp-sheet__who">
              <p className="sp-sheet__tag sp-sheet__tag--sun">{sessions.length > 1 ? `Speaker · ${sessions.length} sessions` : 'Speaker'}</p>
              <h2 className="sp-sheet__name" id="sp-sheet-name">{speaker.name}</h2>
              {complete(speaker.role) && <p className="sp-sheet__role">{speaker.role}</p>}
            </div>
          </div>

          <p className="sp-sheet__note">Woven together in Cameroon</p>
        </section>

        <div className="sp-sheet__main" ref={mainRef}>
          <div className="sp-sheet__bar">
            <p className="sp-sheet__tag sp-sheet__crumb">
              Speakers <span>·</span> {sessions.length ? [...new Set(sessions.map((session) => session.day))].join(' & ') : '2026'}
            </p>
            <div className="sp-sheet__actions">
              <button aria-label={`Previous speaker: ${prev.name}`} className="sp-sheet__btn sp-sheet__btn--icon" onClick={() => step(-1)} type="button">
                <Chevron dir="left" />
              </button>
              <button aria-label={`Next speaker: ${next.name}`} className="sp-sheet__btn sp-sheet__btn--icon" onClick={() => step(1)} type="button">
                <Chevron dir="right" />
              </button>
              <button autoFocus className="sp-sheet__btn sp-sheet__close" onClick={close} type="button">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                Close
              </button>
            </div>
          </div>

          <div className="sp-sheet__content" key={speaker.name}>
            {sessions.length > 1 && (
              <div aria-label={`Sessions by ${speaker.name}`} className="sp-sheet__switch" onKeyDown={handleTabKey} role="tablist">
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
                    <span className="sp-sheet__switch-kind">{session.kind}</span>
                    <span className="sp-sheet__switch-when">{session.day}{session.start ? ` · ${session.start}` : ''}</span>
                  </button>
                ))}
              </div>
            )}

            {sessions.length === 0 && complete(speaker.talk) && (
              <article className="sp-session">
                <h3 className="sp-session__title">{speaker.talk}</h3>
                <p className="sp-session__about">Time and hall for this session are listed in the 2026 programme.</p>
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
                  PyCon Cameroon <span>·</span> {session.date} <span>·</span> {session.day}
                </p>
                <span className={`sp-session__kind sp-session__kind--${session.kind}`}>{session.kind}</span>
                <h3 className="sp-session__title">{session.title}</h3>
                {session.description && <p className="sp-session__about">{session.description}</p>}

                <section className="sp-session__details" aria-label={`Details for ${session.title}`}>
                  <h4 className="sp-session__details-title">Session details</h4>
                  <dl className="sp-session__facts">
                    <div>
                      <dt>Time</dt>
                      <dd>
                        {session.start && session.end ? (
                          <><time dateTime={session.start}>{session.start}</time> – <time dateTime={session.end}>{session.end}</time></>
                        ) : 'To be announced'}
                      </dd>
                    </div>
                    {session.start && session.end && (
                      <div>
                        <dt>Duration</dt>
                        <dd>{duration(session.start, session.end)}</dd>
                      </div>
                    )}
                    <div>
                      <dt>Hall</dt>
                      <dd>{session.room ?? 'To be announced'}</dd>
                    </div>
                    <div>
                      <dt>Language</dt>
                      <dd>{language(session.lang)}</dd>
                    </div>
                    {session.topic && (
                      <div className="sp-session__fact--wide">
                        <dt>Talk focus</dt>
                        <dd>{session.topic}</dd>
                      </div>
                    )}
                  </dl>
                </section>

                {session.others.length > 0 && (
                  <div className="sp-session__with">
                    <p className="sp-sheet__tag sp-session__with-label">On stage with</p>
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
                See the full 2026 programme <Arrow />
              </Link>
              <span className="sp-sheet__hint" aria-hidden="true">Use ← → to browse speakers</span>
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}

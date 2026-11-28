'use client';

import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { KEYNOTES_2026 } from '../content/edition2026';
import { SPEAKERS, nameKey, speakerPhoto } from '../content/speakers2026';
import { DAYS, dateFr, duration, shortDateFr } from '../content/schedule2026';
import type { Day, Kind, Session } from '../content/schedule2026';
import { T } from './T';
import { useLang, useTr } from '../lib/i18n';

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

type SpeakerProfile = { role?: string; topics?: readonly string[] };

const speakerProfiles = new Map<string, SpeakerProfile>(
  [
    ...SPEAKERS.map((speaker) => [speaker.name, { role: speaker.role, topics: speaker.topics }] as const),
    ...KEYNOTES_2026.map((speaker) => [speaker.name, { role: speaker.role }] as const),
  ].map(([name, role]) => [nameKey(name), role] as const),
);

function speakerProfile(name: string) {
  const normalized = nameKey(name);
  const exact = speakerProfiles.get(normalized);
  const prefixMatch = exact ?? [...speakerProfiles].find(([profileName]) => profileName.startsWith(normalized))?.[1];
  if (!prefixMatch) return undefined;

  return {
    role: prefixMatch.role && !/(?:…|\.\.\.)$/.test(prefixMatch.role.trim()) ? prefixMatch.role : undefined,
    topics: prefixMatch.topics,
  };
}

const shortDate = (date: string) => {
  const match = date.match(/, ([A-Za-z]+) (\d+), \d{4}$/);
  return match ? `${match[1].slice(0, 3)} ${match[2]}` : date;
};

const KIND_FR: Record<Kind, string> = { talk: 'conférence', workshop: 'atelier', keynote: 'keynote', panel: 'panel', lightning: 'lightning talk' };

/** French for the speaker topics in content/speakers2026.ts (shown in the session dialog). */
const SPEAKER_TOPIC_FR: Record<string, string> = {
  'Machine learning & AI': 'Machine learning et IA',
  'Web development': 'Développement web',
  'DevOps & infrastructure': 'DevOps et infrastructure',
  'Open source': 'Open source',
  'Python core': 'Cœur de Python',
  'IoT & hardware': 'IoT et matériel',
  'Social impact': 'Impact social',
  'Ubuntu & Linux': 'Ubuntu et Linux',
  Cybersecurity: 'Cybersécurité',
  Education: 'Éducation',
};

function ActivityIcon({ label }: { label: string }) {
  const normalized = label.toLowerCase();
  const kind = normalized.includes('registration') || normalized.includes('welcome')
    ? 'registration'
    : normalized.includes('lunch')
      ? 'meal'
      : normalized.includes('coffee')
        ? 'coffee'
        : normalized.includes('community') || normalized.includes('social')
          ? 'community'
          : 'event';

  return (
    <span className={`program__activity-icon program__activity-icon--${kind}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {kind === 'registration' && <>
          <rect x="5" y="4" width="14" height="17" rx="1" />
          <path d="M9 4V2.5h6V4M9 9h6M9 13h6M9 17h3" />
        </>}
        {kind === 'meal' && <>
          <path d="M6 3v6M3.5 3v4a2.5 2.5 0 0 0 5 0V3M6 9v12M16 3v18M16 3c2.8 2.2 3.5 5.1 3.5 8H16" />
        </>}
        {kind === 'coffee' && <>
          <path d="M4 8h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 4c-1-1 1-1.5 0-2.5M12 4c-1-1 1-1.5 0-2.5" />
        </>}
        {kind === 'community' && <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20v-1a6 6 0 0 1 12 0v1M17 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.6V20" />
        </>}
        {kind === 'event' && <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>}
      </svg>
    </span>
  );
}

function SpeakerAvatar({ name, large = false }: { name: string; large?: boolean }) {
  const photo = speakerPhoto(name);
  const sizeClass = large ? ' program__speaker-avatar--large' : '';

  if (photo) {
    return <Image className={`program__speaker-avatar${sizeClass}`} src={photo} alt="" width={large ? 112 : 38} height={large ? 112 : 38} />;
  }

  return <span className={`program__speaker-avatar program__speaker-avatar--initials${sizeClass}`} aria-hidden="true">{initials(name)}</span>;
}

function SpeakerPortrait({ name }: { name: string }) {
  const photo = speakerPhoto(name);

  if (photo) {
    return <Image className="program-detail__portrait-image" src={photo} alt="" width={640} height={800} sizes="(min-width: 900px) 38vw, 100vw" />;
  }

  return <span className="program-detail__portrait-image program-detail__portrait-image--initials" aria-hidden="true">{initials(name)}</span>;
}

function HallIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m2.5 7.5 7.5-4.25 7.5 4.25v1h-15v-1Z" />
      <path d="M4.5 9v6.25M8 9v6.25M12 9v6.25M15.5 9v6.25M3 15.75h14M2.25 18h15.5" />
    </svg>
  );
}

export default function ProgrammeSchedule() {
  const [activeDay, setActiveDay] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState<{ day: Day; session: Session } | null>(null);
  const [openingKey, setOpeningKey] = useState<string | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const day = DAYS[activeDay];
  const tr = useTr();
  // The dialog only opens after a click, when the saved language is known, so plain strings are safe there.
  const fr = useLang().lang === 'fr';

  function openSession(sessionDay: Day, session: Session, key: string) {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpeningKey(key);
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 150;
    openTimerRef.current = setTimeout(() => {
      setSelectedProgram({ day: sessionDay, session });
      setOpeningKey(null);
      openTimerRef.current = null;
    }, delay);
  }

  function closeSession() {
    setSelectedProgram(null);
  }

  function handleTabKey(event: ReactKeyboardEvent<HTMLDivElement>) {
    let next = activeDay;
    if (event.key === 'ArrowRight') next = (activeDay + 1) % DAYS.length;
    else if (event.key === 'ArrowLeft') next = (activeDay - 1 + DAYS.length) % DAYS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = DAYS.length - 1;
    else return;

    event.preventDefault();
    setActiveDay(next);
    tabRefs.current[next]?.focus();
  }

  useEffect(() => () => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
  }, []);

  useEffect(() => {
    if (!selectedProgram) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleDialogKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedProgram(null);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleDialogKey);
    return () => {
      document.removeEventListener('keydown', handleDialogKey);
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [selectedProgram]);

  const selectedSpeakers = selectedProgram
    ? selectedProgram.session.speakers ?? (selectedProgram.session.speaker ? [selectedProgram.session.speaker] : [])
    : [];
  const featuredSpeaker = selectedSpeakers[0];
  const featuredProfile = featuredSpeaker ? speakerProfile(featuredSpeaker) : undefined;

  return (
    <div className="program__agenda-ui">
      <div className="program__day-tabs" role="tablist" aria-label={tr('Choose a programme day', 'Choisis un jour du programme')} onKeyDown={handleTabKey}>
        {DAYS.map((item, index) => (
          <button
            aria-controls="program-day-panel"
            aria-selected={activeDay === index}
            className="program__day-tab"
            id={`program-day-tab-${item.id}`}
            key={item.id}
            onClick={() => setActiveDay(index)}
            ref={(element) => { tabRefs.current[index] = element; }}
            role="tab"
            tabIndex={activeDay === index ? 0 : -1}
            type="button"
          >
            <span className="program__tab-label"><T en={item.label} fr={item.labelFr ?? item.label} /></span>
            <span className="program__tab-date"><T en={shortDate(item.date)} fr={shortDateFr(item.date)} /></span>
          </button>
        ))}
      </div>

      <section
        aria-labelledby={`program-day-tab-${day.id}`}
        className="program__day-panel"
        id="program-day-panel"
        key={day.id}
        role="tabpanel"
        tabIndex={0}
      >
        <div className="program__day-heading">
          <div>
            <p className="program__edition-label">
              <T
                en={day.subtitle ?? `PyCon Cameroon 2026 · ${day.label}`}
                fr={day.subtitleFr ?? day.subtitle ?? `PyCon Cameroon 2026 · ${day.labelFr ?? day.label}`}
              />
            </p>
            <h2><T en={day.date} fr={dateFr(day.date)} /></h2>
          </div>
          <span className={`program__day-status ${day.complete ? 'program__day-status--complete' : ''}`}>
            {day.complete
              ? <T en="Full timetable" fr="Programme complet" />
              : <T en="Schedule details coming soon" fr="Détails du programme bientôt disponibles" />}
          </span>
        </div>
        <p className="program__agenda-note">
          <T
            en="Each session shows its start time, end time and duration. A 5-minute transition is scheduled between presentations."
            fr="Chaque session indique son heure de début, son heure de fin et sa durée. Une transition de 5 minutes est prévue entre les présentations."
          />
        </p>

        <ol className="program__timeline">
          {day.slots.map((slot, index) => {
            if (slot.type === 'break') {
              return (
                <li className="program__slot program__slot--break" key={`${day.id}-break-${index}`}>
                  <div className="program__slot-time">
                    <time dateTime={slot.start}>{slot.start}</time>
                    {slot.end && <span><T en="to" fr="à" /> {slot.end}</span>}
                  </div>
                  <div className="program__break-content">
                    <ActivityIcon label={slot.label} />
                    <p><T en={slot.label} fr={slot.labelFr ?? slot.label} /></p>
                  </div>
                </li>
              );
            }

            const start = slot.start ?? slot.sessions[0]?.start;
            const sessionListModifier = slot.sessions.length > 1
              ? `program__session-list--${slot.sessions.length}`
              : '';
            return (
              <li className="program__slot program__slot--sessions" key={`${day.id}-sessions-${index}`}>
                <div className="program__slot-time">
                  {start ? <time dateTime={start}>{start}</time> : <span className="program__time-tbc"><T en="Time TBC" fr="Horaire à confirmer" /></span>}
                </div>
                <ul className={`program__session-list ${sessionListModifier}`}>
                  {slot.sessions.map((session, sessionIndex) => {
                    const sessionKey = `${day.id}-${index}-${sessionIndex}`;
                    const speakers = session.speakers ?? (session.speaker ? [session.speaker] : []);

                    return (
                      <li key={`${session.title}-${sessionIndex}`}>
                        <button
                          aria-haspopup="dialog"
                          aria-label={tr(`Open details for ${session.title}`, `Ouvrir les détails de ${session.title}`)}
                          className={`program__session program__session--${session.kind}${openingKey === sessionKey ? ' program__session--opening' : ''}`}
                          onClick={() => openSession(day, session, sessionKey)}
                          type="button"
                        >
                          <span className="program__session-topline">
                            <span aria-level={3} className="program__session-title" role="heading">{session.title}</span>
                            <span className={`program__kind program__kind--${session.kind}`}><T en={session.kind} fr={KIND_FR[session.kind]} /></span>
                          </span>
                          {session.description && (
                            <span className="program__session-description"><T en={session.description} fr={session.descriptionFr ?? session.description} /></span>
                          )}
                          {session.start && session.end && (
                            <span className="program__session-time">
                              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M10 5.75v4.5l2.75 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                              <time dateTime={session.start}>{session.start}</time>–<time dateTime={session.end}>{session.end}</time>
                              <span>· {duration(session.start, session.end)}</span>
                            </span>
                          )}
                          {speakers.length > 0 && (
                            <span className="program__speaker-list">
                              {speakers.map((speaker) => (
                                <span className="program__speaker-line" key={speaker}>
                                  <SpeakerAvatar name={speaker} />
                                  <span className="program__speaker">{speaker}</span>
                                </span>
                              ))}
                            </span>
                          )}
                          <span className="program__session-meta">
                            {session.room && <span className="program__room"><HallIcon />{session.room}</span>}
                            {/* `.program__session-meta span` styles every span as a dotted item, so each language is its own item */}
                            {session.topic && <>
                              <span data-l="en" lang="en">{session.topic}</span>
                              <span data-l="fr" lang="fr">{session.topicFr ?? session.topic}</span>
                            </>}
                            {session.lang && <span className="program__language">{session.lang}</span>}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ol>
      </section>

      {selectedProgram && typeof document !== 'undefined' && createPortal(
        // data-lenis-prevent: the wheel scrolls the dialog natively instead of the page behind it
        <div className="program-detail-overlay" role="presentation" data-lenis-prevent>
          <aside
            aria-labelledby="program-detail-title"
            aria-modal="true"
            className="program-detail"
            role="dialog"
          >
            <section
              aria-label={selectedSpeakers.length > 0 ? tr('Speaker profile', 'Profil de l’intervenant') : tr('Session artwork', 'Visuel de la session')}
              className="program-detail__visual"
            >
              <svg className="program-detail__weave" viewBox="0 0 600 760" fill="none" aria-hidden="true">
                <path d="M-70 176C91 53 206 74 292 174s154 118 274 26 155-131 224-76" />
                <path d="M-82 350c132 121 244 127 350 11s177-117 276-18 171 116 271 7" />
                <path d="M-70 541c124-126 243-139 357-26s175 136 283 29 174-125 264-29" />
                <circle cx="274" cy="157" r="6" />
                <circle cx="298" cy="341" r="6" />
                <circle cx="282" cy="527" r="6" />
              </svg>
              <div className="program-detail__visual-topline">
                <p className="program-detail__brand">PyCon Cameroon <span>·</span> 2026</p>
              </div>

              {featuredSpeaker ? (
                <>
                  <div className="program-detail__portrait-frame">
                    <SpeakerPortrait name={featuredSpeaker} />
                    <span className="program-detail__portrait-index">01 / {String(selectedSpeakers.length).padStart(2, '0')}</span>
                  </div>
                  <div className="program-detail__featured-person">
                    <p className="program-detail__side-label">
                      {selectedSpeakers.length > 1 ? tr('Featured speaker', 'Intervenant à la une') : tr('Speaker', 'Intervenant')}
                    </p>
                    <h3>{featuredSpeaker}</h3>
                    {featuredProfile?.role && <p className="program-detail__role">{featuredProfile.role}</p>}
                    {featuredProfile?.topics && featuredProfile.topics.length > 0 && (
                      <ul className="program-detail__topics" aria-label={tr(`${featuredSpeaker} topics`, `Thèmes de ${featuredSpeaker}`)}>
                        {featuredProfile.topics.map((topic) => <li key={topic}>{fr ? SPEAKER_TOPIC_FR[topic] ?? topic : topic}</li>)}
                      </ul>
                    )}
                  </div>
                  {selectedSpeakers.length > 1 && (
                    <div className="program-detail__lineup">
                      <p className="program-detail__side-label">{tr('Also on stage', 'Aussi sur scène')}</p>
                      {selectedSpeakers.slice(1).map((speaker, index) => (
                        <div className="program-detail__lineup-person" key={speaker}>
                          <span className="program-detail__lineup-number">0{index + 2}</span>
                          <SpeakerAvatar name={speaker} />
                          <span className="program-detail__lineup-copy">
                            <span className="program-detail__lineup-name">{speaker}</span>
                            {speakerProfile(speaker)?.role && (
                              <span className="program-detail__lineup-role">{speakerProfile(speaker)?.role}</span>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="program-detail__session-art">
                  <span className="program-detail__session-art-mark" aria-hidden="true">Py</span>
                  <p className="program-detail__side-label">{tr('Session format', 'Format de la session')}</p>
                  <h3>{fr ? KIND_FR[selectedProgram.session.kind] : selectedProgram.session.kind}</h3>
                  {selectedProgram.session.topic && <p>{fr ? selectedProgram.session.topicFr ?? selectedProgram.session.topic : selectedProgram.session.topic}</p>}
                </div>
              )}

              <p className="program-detail__visual-foot">{tr('Woven together in Cameroon', 'Tissé ensemble au Cameroun')}</p>
            </section>

            <section className="program-detail__main">
              <div className="program-detail__topbar">
                <p className="program-detail__main-brand">Programme <span>·</span> {fr ? selectedProgram.day.labelFr ?? selectedProgram.day.label : selectedProgram.day.label}</p>
                <button
                  aria-label={tr('Close programme details', 'Fermer les détails du programme')}
                  className="program-detail__close"
                  onClick={closeSession}
                  ref={closeButtonRef}
                  type="button"
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <span>{tr('Close', 'Fermer')}</span>
                </button>
              </div>

              <div className="program-detail__content">
                <header className="program-detail__intro">
                  <p className="program-detail__eyebrow">
                    {(fr ? selectedProgram.day.subtitleFr : undefined) ?? selectedProgram.day.subtitle ?? 'PyCon Cameroon'}
                    <span aria-hidden="true">·</span>
                    {fr ? dateFr(selectedProgram.day.date) : selectedProgram.day.date}
                  </p>
                  <span className={`program__kind program__kind--${selectedProgram.session.kind}`}>
                    {fr ? KIND_FR[selectedProgram.session.kind] : selectedProgram.session.kind}
                  </span>
                  <h2 id="program-detail-title">{selectedProgram.session.title}</h2>
                  {selectedProgram.session.description && (
                    <p className="program-detail__description">
                      {fr ? selectedProgram.session.descriptionFr ?? selectedProgram.session.description : selectedProgram.session.description}
                    </p>
                  )}
                  {selectedProgram.session.topic && (
                    <p className="program-detail__focus">
                      <span>{tr('Talk focus', 'Thème abordé')}</span>
                      {fr ? selectedProgram.session.topicFr ?? selectedProgram.session.topic : selectedProgram.session.topic}
                    </p>
                  )}
                </header>

                <section className="program-detail__facts" aria-labelledby="program-detail-facts-title">
                  <h3 id="program-detail-facts-title">{tr('Session details', 'Détails de la session')}</h3>
                  <dl>
                    <div>
                      <dt>{tr('Time', 'Horaire')}</dt>
                      <dd>
                        {selectedProgram.session.start && selectedProgram.session.end
                          ? `${selectedProgram.session.start} – ${selectedProgram.session.end}`
                          : tr('Time to be announced', 'Horaire à annoncer')}
                      </dd>
                    </div>
                    {selectedProgram.session.start && selectedProgram.session.end && (
                      <div>
                        <dt>{tr('Duration', 'Durée')}</dt>
                        <dd>{duration(selectedProgram.session.start, selectedProgram.session.end)}</dd>
                      </div>
                    )}
                    <div>
                      <dt>{tr('Hall', 'Salle')}</dt>
                      <dd>{selectedProgram.session.room ?? tr('To be announced', 'À annoncer')}</dd>
                    </div>
                    <div>
                      <dt>{tr('Language', 'Langue')}</dt>
                      <dd>{selectedProgram.session.lang}</dd>
                    </div>
                  </dl>
                </section>
              </div>
            </section>
          </aside>
        </div>,
        document.body,
      )}
    </div>
  );
}

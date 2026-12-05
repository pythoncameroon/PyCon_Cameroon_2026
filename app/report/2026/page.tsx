import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '../../../components/Mark';
import { ReportBars } from '../../../components/ReportBars';
import { Figure, Head, PageIntro, PageScope } from '../../../components/ui';
import { EDITION_2026, FORMATS_2026, KEYNOTES_2026, LANGUAGES_2026, PARTNERS_2026, PHOTOS, RECAP_DAYS, RECAP_MOMENTS, SPONSORS_2026, STATS_2026 } from '../../../content/edition2026';
import { DAYS, dateFr, type Kind, type Session } from '../../../content/schedule2026';
import { SPEAKERS, TOPICS, TOPIC_LABELS, nameKey, speakerPhoto } from '../../../content/speakers2026';
import SpeakerWall, { type SpeakerEntry } from '../../../components/SpeakerWall';
import { LINKS } from '../../../lib/site';
import { pageMetadata } from '../../../lib/seo';
import '../../pages.css';
import { T, type L } from '../../../components/T';

export const metadata = pageMetadata({
  title: 'PyCon Cameroon 2026 Report | Yaoundé',
  description: 'Read the PyCon Cameroon 2026 event report: three days of Python talks, workshops and community in Yaoundé from 17–19 September.',
  path: '/report/2026',
  absoluteTitle: true,
});

/* ——— everything below is worked out from content/: the schedule, the speakers and the 2026 numbers ——— */

const KIND: Record<Kind, { one: L; many: L }> = {
  keynote: { one: { en: 'keynote', fr: 'keynote' }, many: { en: 'keynotes', fr: 'keynotes' } },
  talk: { one: { en: 'talk', fr: 'conférence' }, many: { en: 'talks', fr: 'conférences' } },
  workshop: { one: { en: 'workshop', fr: 'atelier' }, many: { en: 'workshops', fr: 'ateliers' } },
  panel: { one: { en: 'panel', fr: 'panel' }, many: { en: 'panels', fr: 'panels' } },
  lightning: { one: { en: 'lightning talks', fr: 'lightning talks' }, many: { en: 'lightning talks', fr: 'lightning talks' } },
};

const KIND_ORDER: Kind[] = ['keynote', 'talk', 'workshop', 'panel', 'lightning'];

/** An opening has no speaker: it is listed, but it is not counted as a keynote. */
const isOpening = (s: Session) => s.kind === 'keynote' && !s.speaker && !s.speakers?.length;

const sessionsOf = (id: string) =>
  (DAYS.find((d) => d.id === id)?.slots ?? []).flatMap((slot) =>
    slot.type === 'sessions' ? slot.sessions.map((s) => ({ ...s, start: slot.start ?? s.start })) : [],
  );

/** "11 talks · 1 workshop · 1 keynote", in both languages. */
function counts(sessions: Session[]): L {
  const parts = KIND_ORDER.map((kind) => ({ kind, n: sessions.filter((s) => s.kind === kind && !isOpening(s)).length })).filter((c) => c.n > 0);
  const say = (lang: 'en' | 'fr') =>
    parts.map(({ kind, n }) => (kind === 'lightning' ? KIND[kind].one[lang] : `${n} ${(n === 1 ? KIND[kind].one : KIND[kind].many)[lang]}`)).join(' · ');
  return { en: say('en'), fr: say('fr') };
}

const who = (s: Session) => s.speaker ?? s.speakers?.join(', ') ?? '';

/** Topics by the number of talks that covered them, most first. */
const TOPIC_COUNTS = TOPICS.map((topic) => ({ label: TOPIC_LABELS[topic], value: SPEAKERS.filter((s) => s.topics.includes(topic)).length }))
  .filter((t) => t.value > 0)
  .sort((a, b) => b.value - a.value);

/** Text cut short in the source ends in '…': the page only prints what is complete. */
const whole = (text: string) => (text.trim().endsWith('…') ? '' : text);

/** Each speaker with every session they gave, found in the schedule by name, for the detail sheet. */
const SPEAKER_ENTRIES: SpeakerEntry[] = SPEAKERS.map((speaker) => {
  const key = nameKey(speaker.name);
  const mine = (s: Session) =>
    [s.speaker, ...(s.speakers ?? [])].some((n) => {
      const k = n ? nameKey(n) : '';
      return k !== '' && (k === key || k.startsWith(key) || key.startsWith(k));
    });
  const sessions = DAYS.flatMap((day) =>
    sessionsOf(day.id)
      .filter(mine)
      .map((s) => ({
        title: s.title,
        kind: KIND[s.kind].one,
        day: { en: `${day.label} · ${day.date.replace(/, \d{4}$/, '')}`, fr: `${day.labelFr ?? day.label} · ${dateFr(day.date).replace(/ \d{4}$/, '')}` },
        time: [s.start, s.end].filter(Boolean).join(' – '),
        room: s.room,
        lang: s.lang,
        description: s.description ? { en: s.description, fr: s.descriptionFr ?? s.description } : undefined,
      })),
  );
  return {
    name: speaker.name,
    photo: speakerPhoto(speaker.name),
    role: whole(speaker.role),
    talk: whole(speaker.talk) || sessions[0]?.title || '',
    topics: speaker.topics.map((t) => TOPIC_LABELS[t]),
    sessions,
  };
});

const SUPPORTERS = SPONSORS_2026.flatMap((tier) => tier.sponsors).length;

export default function Report2026Page() {
  const maxFormat = Math.max(...FORMATS_2026.map((item) => item.value));
  const maxLanguage = Math.max(...LANGUAGES_2026.map((item) => item.value));

  return (
    <PageScope name="inner">
      <PageIntro
        variant="night"
        label={<T en="Past edition · Report 2026" fr="Édition précédente · Rapport 2026" />}
        title={{ en: 'Three days in\nYaoundé', fr: 'Trois jours à\nYaoundé' }}
        lede={
          <p>
            <T
              en="PyCon Cameroon brought Python developers, students, researchers and companies together at Girafe Hôtel from 17–19 September 2026. Here is the edition at a glance, with the programme, speakers and moments that made it."
              fr="PyCon Cameroon a réuni développeurs Python, étudiants, chercheurs et entreprises au Girafe Hôtel du 17 au 19 septembre 2026. Voici l’édition en un coup d’œil, avec le programme, les intervenants et les moments qui l’ont marquée."
            />
          </p>
        }
      >
        <dl className="facts report-intro__facts">
          <div><dt><T en="Edition" fr="Édition" /></dt><dd>{EDITION_2026.name}</dd></div>
          <div><dt><T en="Dates" fr="Dates" /></dt><dd><T v={EDITION_2026.dates} /></dd></div>
          <div><dt><T en="Venue" fr="Lieu" /></dt><dd>{EDITION_2026.venue}</dd></div>
          <div><dt><T en="Languages" fr="Langues" /></dt><dd><T en="English · French · bilingual" fr="Anglais · français · bilingue" /></dd></div>
        </dl>
      </PageIntro>

      <section className="section wrap report-cover" aria-label="PyCon Cameroon 2026 closing session">
        <Figure photo={PHOTOS.closing} ratio="2.05 / 1" sizes="100vw" top />
      </section>

      <section className="section deep report-stats" aria-labelledby="report-stats-title">
        <div className="wrap">
          <Head label={<T en="The edition, at a glance" fr="L’édition en un coup d’œil" />} id="report-stats-title" title={<T en="A room full of Python people" fr="Une salle pleine de pythonistes" />} />
          <dl className="report-stats__grid">
            {STATS_2026.map((stat, index) => (
              <div className={index === 0 ? 'report-stat report-stat--accent' : 'report-stat'} key={stat.label.en}>
                <dt>{stat.value}</dt>
                <dd><T v={stat.label} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section report-days" aria-labelledby="report-days-title">
        <div className="wrap">
          <Head
            label={<T en="17, 18 and 19 September" fr="17, 18 et 19 septembre" />}
            id="report-days-title"
            title={<T en="Three days, day by day" fr="Trois jours, jour après jour" />}
            aside={<p className="muted report-aside"><T en="What happened each day, with every session that was on the programme." fr="Ce qui s’est passé chaque jour, avec toutes les sessions au programme." /></p>}
          />
          <ol className="report-days__list">
            {RECAP_DAYS.map((recap) => {
              const day = DAYS.find((d) => d.id === recap.id);
              if (!day) return null;
              const sessions = sessionsOf(recap.id);
              const [lead, ...rest] = recap.photos;
              return (
                <li className="report-day" key={recap.id}>
                  <div className="report-day__text">
                    <p className="report-day__when">
                      <T en={`${day.label} · ${day.date.replace(/, \d{4}$/, '')}`} fr={`${day.labelFr ?? day.label} · ${dateFr(day.date)}`} />
                    </p>
                    <h3 className="h3 report-day__title"><T v={recap.title} /></h3>
                    <p className="prose"><T v={recap.text} /></p>
                    <p className="report-day__counts"><T v={counts(sessions)} /></p>
                    <details className="report-day__sessions">
                      <summary>
                        <T en={`All ${sessions.length} sessions of ${day.label.toLowerCase()}`} fr={`Les ${sessions.length} sessions du ${(day.labelFr ?? day.label).toLowerCase()}`} />
                      </summary>
                      <ul>
                        {sessions.map((s) => (
                          <li key={`${s.start}-${s.title}`}>
                            <span className="report-day__time">{s.start}</span>
                            <span className="report-day__session">
                              <strong>{s.title}</strong>
                              {who(s) && <span>{who(s)}</span>}
                            </span>
                            <span className="report-day__kind">
                              <T v={isOpening(s) ? { en: 'opening', fr: 'ouverture' } : KIND[s.kind].one} /> · {s.lang}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </div>
                  <div className="report-day__photos">
                    <figure className="report-shot report-shot--lead">
                      <div className="report-shot__frame"><Image src={lead.src} alt={lead.alt} fill sizes="(min-width: 900px) 55vw, 100vw" /></div>
                      {lead.caption && <figcaption><T v={lead.caption} /></figcaption>}
                    </figure>
                    {rest.map((photo) => (
                      <figure className="report-shot" key={photo.src}>
                        <div className="report-shot__frame"><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 900px) 18vw, 33vw" /></div>
                        {photo.caption && <figcaption><T v={photo.caption} /></figcaption>}
                      </figure>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="report-credit"><T en="Photos: PyCon Cameroon 2026" fr="Photos : PyCon Cameroon 2026" /></p>
        </div>
      </section>

      <section className="section report-keynotes" aria-labelledby="report-keynotes-title">
        <div className="wrap">
          <Head label={<T en="Three days · Three keynotes" fr="Trois jours · Trois keynotes" />} id="report-keynotes-title" title={<T en="Voices from the stage" fr="Des voix sur scène" />} />
          <ol className="report-keynotes__grid">
            {KEYNOTES_2026.map((keynote) => (
              <li key={keynote.name}>
                <Figure photo={keynote.photo} ratio="4 / 5" sizes="(min-width: 900px) 30vw, 90vw" top />
                <p className="eyebrow report-keynotes__day"><T en={keynote.day.en.replace(' · ', ' / ')} fr={keynote.day.fr.replace(' · ', ' / ')} /> · {keynote.lang}</p>
                <h3 className="h3">{keynote.name}</h3>
                <p className="muted">{keynote.role}</p>
                <p className="report-keynotes__talk"><T en={<>“{keynote.talk}”</>} fr={<>« {keynote.talk} »</>} /></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section wrap report-programme" aria-labelledby="report-programme-title">
        <Head
          label={<T en="Programme and access" fr="Programme et accès" />}
          id="report-programme-title"
          title={<T en="37 sessions, English and French" fr="37 sessions, en anglais et en français" />}
          aside={<p className="muted report-aside"><T en="Talks, workshops, keynotes and a panel across three days, from machine learning to the Python core." fr="Conférences, ateliers, keynotes et un panel sur trois jours, du machine learning au cœur de Python." /></p>}
        />
        <div className="report-programme__columns">
          <ReportBars title={<T en="Session formats" fr="Formats des sessions" />} items={FORMATS_2026} max={maxFormat} />
          <ReportBars title={<T en="Session languages" fr="Langues des sessions" />} items={LANGUAGES_2026} max={maxLanguage} />
          <ReportBars title={<T en="Topics, by number of talks" fr="Thèmes, par nombre de conférences" />} items={TOPIC_COUNTS} max={TOPIC_COUNTS[0].value} />
        </div>
      </section>

      <section className="section report-speakers" aria-labelledby="report-speakers-title">
        <div className="wrap">
          <Head
            label={<T en="On stage in 2026" fr="Sur scène en 2026" />}
            id="report-speakers-title"
            title={<T en="Everyone who spoke" fr="Toutes celles et ceux qui ont pris la parole" />}
            aside={
              <a className="link" href="https://cm.pycon.org/2026/en/speakers" target="_blank" rel="noreferrer">
                <T en="Speaker profiles on the 2026 site" fr="Les profils sur le site 2026" /> <Arrow dir="out" />
              </a>
            }
          />
          <SpeakerWall speakers={SPEAKER_ENTRIES} />
        </div>
      </section>

      <section className="section deep report-moments" aria-labelledby="report-moments-title">
        <div className="wrap">
          <Head label={<T en="Between the sessions" fr="Entre les sessions" />} id="report-moments-title" title={<T en="More than talks" fr="Plus que des conférences" />} />
          <ul className="report-moments__grid">
            {RECAP_MOMENTS.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <div className="report-moments__frame"><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 900px) 40vw, 50vw" /></div>
                  {photo.caption && <figcaption><T v={photo.caption} /></figcaption>}
                </figure>
              </li>
            ))}
          </ul>
          <p className="report-credit"><T en="Photos: PyCon Cameroon 2026" fr="Photos : PyCon Cameroon 2026" /></p>
        </div>
      </section>

      <section className="section wrap report-community" aria-labelledby="report-community-title">
        <div className="report-community__photo">
          <Figure photo={PHOTOS.attendees} ratio="4 / 3" sizes="(min-width: 900px) 48vw, 90vw" top />
        </div>
        <div className="report-community__copy">
          <p className="eyebrow"><T en="Made possible together" fr="Rendu possible ensemble" /></p>
          <h2 className="h2" id="report-community-title"><T en="More than 500 came to take part." fr="Plus de 500 personnes sont venues participer." /></h2>
          <p className="prose">
            <T
              en="The 2026 edition welcomed attendees from across Cameroon and beyond, with speakers from six countries. Organisers, volunteers, community partners and sponsors helped make the programme and access possible."
              fr="L’édition 2026 a accueilli des participants de tout le Cameroun et d’ailleurs, avec des intervenants venus de six pays. Organisateurs, bénévoles, partenaires communautaires et sponsors ont rendu possibles le programme et l’accès."
            />
          </p>
          <div className="actions">
            <Link className="btn btn--line" href="/sponsors#thank-you">
              <T en="Meet the 2026 sponsors" fr="Découvre les sponsors 2026" /> <Arrow dir="out" />
            </Link>
            <span className="mono">{SPONSORS_2026.flatMap((tier) => tier.sponsors).length} <T en="sponsors and supporters" fr="sponsors et soutiens" /></span>
          </div>
        </div>
      </section>

      <section className="section report-backers" aria-labelledby="report-backers-title">
        <div className="wrap">
          <Head
            label={<T en="Sponsors and partners" fr="Sponsors et partenaires" />}
            id="report-backers-title"
            title={<T en="Who backed the first edition" fr="Qui a soutenu la première édition" />}
            aside={
              <Link className="link" href="/sponsors">
                <T en="Sponsor the 2027 edition" fr="Sponsorise l’édition 2027" /> <Arrow />
              </Link>
            }
          />
          <div className="backers">
            <h3 className="backers__count"><T en={`${SUPPORTERS} sponsors`} fr={`${SUPPORTERS} sponsors`} /></h3>
            {SPONSORS_2026.map((tier, i) => (
              <div className={`backers__tier${i === 0 ? ' backers__tier--lead' : ''}`} key={tier.tier.en}>
                <p className="backers__label mono"><T v={tier.tier} /></p>
                <ul className="backers__logos">
                  {tier.sponsors.map((sponsor) => (
                    <li key={sponsor.name}>
                      <a className={`backer${sponsor.lockup ? ' backer--lockup' : ''}`} href={sponsor.url} target="_blank" rel="noreferrer" aria-label={sponsor.name}>
                        {sponsor.logo && <Image src={sponsor.logo} alt="" width={sponsor.lockup ? 300 : 88} height={sponsor.lockup ? 90 : 88} unoptimized />}
                        {!sponsor.lockup && <span>{sponsor.name}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <h3 className="backers__count backers__count--partners">
              <T en={`${PARTNERS_2026.length} community partners`} fr={`${PARTNERS_2026.length} partenaires communautaires`} />
            </h3>
            <ul className="backers__partners">
              {PARTNERS_2026.map((partner) => (
                <li key={partner.name}>
                  <a className="backer backer--partner" href={partner.url} target="_blank" rel="noreferrer">
                    <Image src={partner.logo} alt="" width={88} height={88} />
                    <span>{partner.name}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="muted report-backers__team">
              <T
                en={<>Organised by volunteers from Python Cameroon. <Link className="link" href="/about#team">Meet the team</Link></>}
                fr={<>Organisé par des bénévoles de Python Cameroon. <Link className="link" href="/about#team">Découvre l’équipe</Link></>}
              />
            </p>
          </div>
        </div>
      </section>

      <section className="section deep report-downloads" aria-labelledby="report-downloads-title">
        <div className="wrap report-downloads__in">
          <div>
            <p className="eyebrow"><T en="Keep exploring" fr="Pour aller plus loin" /></p>
            <h2 className="h2" id="report-downloads-title"><T en="The full record." fr="Le compte rendu complet." /></h2>
          </div>
          <div className="report-downloads__links">
            <a className="btn btn--taxi" href={LINKS.reportPdfEn} target="_blank" rel="noreferrer">
              <T en="Download report · English" fr="Télécharger le rapport · anglais" /> <Arrow dir="out" />
            </a>
            <a className="btn btn--line" href={LINKS.reportPdfFr} target="_blank" rel="noreferrer">
              <T en="Télécharger le rapport · Français" fr="Télécharger le rapport · français" /> <Arrow dir="out" />
            </a>
            <a className="link" href={LINKS.agenda2026} target="_blank" rel="noreferrer">
              <T en="Browse the 2026 agenda" fr="Parcours le programme 2026" /> <Arrow dir="out" />
            </a>
            <a className="link" href={LINKS.report2026} target="_blank" rel="noreferrer">
              <T en="Open the original online report" fr="Ouvre le rapport original en ligne" /> <Arrow dir="out" />
            </a>
            <Link className="link" href="/agenda">
              <T en="See the 2027 programme status" fr="Vois où en est le programme 2027" /> <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </PageScope>
  );
}

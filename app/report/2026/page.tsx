import type { ReactNode } from 'react';
import Link from 'next/link';
import { Arrow } from '../../../components/Mark';
import { Figure, Head, PageIntro, PageScope } from '../../../components/ui';
import { EDITION_2026, FORMATS_2026, KEYNOTES_2026, LANGUAGES_2026, PHOTOS, SPONSORS_2026, STATS_2026 } from '../../../content/edition2026';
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

      <section className="section wrap report-programme" aria-labelledby="report-programme-title">
        <Head
          label={<T en="Programme and access" fr="Programme et accès" />}
          id="report-programme-title"
          title={<T en="37 sessions, English and French" fr="37 sessions, en anglais et en français" />}
          aside={<p className="muted"><T en="Talks, workshops, keynotes and a panel across three days." fr="Conférences, ateliers, keynotes et un panel sur trois jours." /></p>}
        />
        <div className="report-programme__columns">
          <ReportBars title={<T en="Session formats" fr="Formats des sessions" />} items={FORMATS_2026} max={maxFormat} />
          <ReportBars title={<T en="Session languages" fr="Langues des sessions" />} items={LANGUAGES_2026} max={maxLanguage} />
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

function ReportBars({ title, items, max }: { title: ReactNode; items: readonly { label: L; value: number }[]; max: number }) {
  return (
    <div className="report-bars">
      <h3 className="h3">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.label.en}>
            <div className="report-bars__meta"><span><T v={item.label} /></span><span className="mono">{item.value}</span></div>
            <span className="report-bars__track" aria-hidden="true">
              <span style={{ width: `${(item.value / max) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

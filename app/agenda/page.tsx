import ProgrammeSchedule from '../../components/ProgrammeSchedule';
import Link from 'next/link';
import { Arrow } from '../../components/Mark';
import { EDITION_2026, PHOTOS } from '../../content/edition2026';
import { SITE, STATUS, LINKS, UPDATES_SUBJECT } from '../../lib/site';
import { pageMetadata } from '../../lib/seo';
import { Figure, Head, PageIntro, PageScope } from '../../components/ui';
import './agenda.css';
import '../pages.css';
import type { ReactNode } from 'react';
import { T } from '../../components/T';

/**
 * Like T, but the language wrappers are <bdi>, not <span>: `.program-hero__when span` styles the
 * separator dot, so a span wrapper would pick up its accent colour and padding.
 */
function Tb({ en, fr }: { en: ReactNode; fr: ReactNode }) {
  return (
    <>
      <bdi data-l="en" lang="en">{en}</bdi>
      <bdi data-l="fr" lang="fr">{fr}</bdi>
    </>
  );
}

const PUBLISHED = STATUS.schedule === 'published';

export const metadata = PUBLISHED
  ? pageMetadata({
      title: `PyCon Cameroon 2026 Programme | ${EDITION_2026.city}`,
      description: `Review the PyCon Cameroon 2026 programme in ${EDITION_2026.city}, including Python talks, workshops and community sessions from ${EDITION_2026.dates.en}.`,
      path: '/agenda',
      absoluteTitle: true,
    })
  : pageMetadata({
      title: 'Programme',
      description: `The PyCon Cameroon ${SITE.year} programme in ${SITE.city} is coming soon: talks, workshops and lightning talks chosen through an open call for proposals.`,
      path: '/agenda',
    });

/** How the programme comes together, in order. The last step is the "my programme" tool in ProgrammeSchedule. */
const STEPS = [
  {
    title: { en: 'The call for proposals opens', fr: 'L’appel à propositions ouvre' },
    body: {
      en: 'Anyone can propose a talk, a workshop or a lightning talk, in English or in French.',
      fr: 'Tout le monde peut proposer une conférence, un atelier ou un lightning talk, en anglais ou en français.',
    },
  },
  {
    title: { en: 'The programme is published here', fr: 'Le programme est publié ici' },
    body: {
      en: 'Once the sessions are chosen, the timetable appears on this page, day by day.',
      fr: 'Une fois les sessions choisies, le programme apparaît sur cette page, jour par jour.',
    },
  },
  {
    title: { en: 'You build your own programme', fr: 'Tu composes ton programme' },
    body: {
      en: 'Pick the sessions you want to attend and download your selection as a PDF.',
      fr: 'Choisis les sessions que tu veux suivre et télécharge ta sélection en PDF.',
    },
  },
];

/** Shown until STATUS.schedule is 'published' in lib/site.ts: no 2026 timetable, only what is coming for 2027. */
function ProgrammeSoon() {
  return (
    <PageScope name="inner">
      <PageIntro
        variant="river"
        label={<T en={`Programme · ${SITE.city} ${SITE.year}`} fr={`Programme · ${SITE.city} ${SITE.year}`} />}
        title={{ en: 'The programme\nis coming soon', fr: 'Le programme\narrive bientôt' }}
        lede={
          <p>
            <T
              en={`Talks, workshops and lightning talks, in English and French. The ${SITE.year} timetable is published here after the call for proposals.`}
              fr={`Conférences, ateliers et lightning talks, en anglais et en français. Le programme ${SITE.year} sera publié ici après l’appel à propositions.`}
            />
          </p>
        }
      >
        <Figure photo={PHOTOS.workshops} ratio="4 / 3" sizes="(min-width: 900px) 40vw, 100vw" priority />
      </PageIntro>

      <section className="section wrap" aria-labelledby="soon-title">
        <Head
          label={<T en="Coming soon" fr="Bientôt" />}
          id="soon-title"
          title={<T en="From proposals to your programme" fr="Des propositions à ton programme" />}
        />
        <div className="split">
          <div data-reveal>
            <Figure photo={PHOTOS.hall} ratio="4 / 3" sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
          <div>
            <ol className="sp-why" data-stagger>
              {STEPS.map((step) => (
                <li key={step.title.en}>
                  <h3 className="h3"><T v={step.title} /></h3>
                  <p className="prose"><T v={step.body} /></p>
                </li>
              ))}
            </ol>
            <div className="actions soon-actions">
              <a className="btn btn--taxi" href={LINKS.mail(UPDATES_SUBJECT)}>
                <T en="Sign up for updates" fr="Inscris-toi pour être prévenu" /> <Arrow />
              </a>
              <Link className="link" href="/speakers#cfp">
                <T en="How to propose a talk" fr="Comment proposer une conférence" /> <Arrow />
              </Link>
            </div>
            <p className="muted soon-archive">
              <T en="Looking for last year? " fr="Tu cherches l’édition passée ? " />
              <Link className="link" href="/report/2026">
                <T en="Read the 2026 report" fr="Lis le rapport 2026" /> <Arrow />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </PageScope>
  );
}

export default function ProgrammePage() {
  if (!PUBLISHED) return <ProgrammeSoon />;

  return (
    <PageScope name="agenda">
      <section className="program-hero f-river" aria-labelledby="programme-title">
        <svg className="program-hero__weave" viewBox="0 0 1000 640" fill="none" aria-hidden="true">
          <path className="program-hero__thread program-hero__thread--sun" d="M-18 158C115 36 230 35 340 143s159 128 262 76 184-173 327-98" />
          <path className="program-hero__thread program-hero__thread--cream" d="M-18 314c126 123 250 129 362 14s180-118 278-21 177 118 307 7" />
          <path className="program-hero__thread program-hero__thread--mist" d="M-18 488c122-119 240-128 355-19s184 123 286 20 178-120 306-5" />
          <circle className="program-hero__knot program-hero__knot--sun" cx="322" cy="126" r="7" />
          <circle className="program-hero__knot program-hero__knot--cream" cx="350" cy="303" r="7" />
          <circle className="program-hero__knot program-hero__knot--mist" cx="329" cy="469" r="7" />
        </svg>
        <div className="wrap program-hero__in">
          <div className="program-hero__copy">
            <h1 className="program-hero__title" id="programme-title">
              <T
                en={<>Conference <span className="program-hero__title-accent">Agenda</span></>}
                fr={<><span className="program-hero__title-accent">Programme</span> de la conférence</>}
              />
            </h1>
            <p className="program-hero__when">
              <Tb en={EDITION_2026.dates.en} fr={EDITION_2026.dates.fr} /> <span aria-hidden="true">·</span> {EDITION_2026.city}
            </p>
          </div>
        </div>
      </section>

      <section id="agenda" className="program-agenda f-paper" aria-label="Programme by day">
        <div className="wrap">
          <ProgrammeSchedule />
        </div>
      </section>
    </PageScope>
  );
}

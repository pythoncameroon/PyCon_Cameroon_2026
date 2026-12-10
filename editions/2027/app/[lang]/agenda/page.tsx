import Image from 'next/image';
import ProgrammeSchedule from '../../../components/ProgrammeSchedule';
import Link from '../../../components/LangLink';
import { Arrow } from '../../../components/Mark';
import { EDITION_2026, PHOTOS } from '../../../content/edition2026';
import { SITE, STATUS, LINKS, UPDATES_SUBJECT } from '../../../lib/site';
import { pageMetadata } from '../../../lib/seo';
import { Figure, Head, PageIntro, PageScope } from '../../../components/ui';
import './agenda.css';
import '../pages.css';
import type { ReactNode } from 'react';
import { T } from '../../../components/T';
import { Weave } from '../../../components/Weave';

const PUBLISHED = STATUS.schedule === 'published';

export const generateMetadata = PUBLISHED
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
              <a className="link" href={LINKS.past2026} target="_blank" rel="noreferrer">
                <T en="Visit the 2026 site" fr="Visite le site 2026" /> <Arrow />
              </a>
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
        <div className="wrap program-hero__in">
          <div className="program-hero__copy">
            <Weave accent className="program-hero__weave" />
            <h1 className="program-hero__title" id="programme-title">
              <T
                en={
                  <>
                    <span className="program-hero__line">Conference</span>{' '}
                    <span className="program-hero__line program-hero__title-accent">Agenda</span>
                  </>
                }
                fr={
                  <>
                    <span className="program-hero__line program-hero__title-accent">Programme</span>{' '}
                    <span className="program-hero__line">de la conférence</span>
                  </>
                }
              />
            </h1>
            <p className="program-hero__when">
              <T v={EDITION_2026.dates} /> <span className="program-hero__dot" aria-hidden="true">·</span> {EDITION_2026.city}
            </p>
          </div>

          <figure className="program-hero__print">
            <div className="program-hero__photo">
              <Image src={PHOTOS.hall.src} alt={PHOTOS.hall.alt} fill priority sizes="(min-width: 961px) 34vw, (min-width: 601px) 46vw, 80vw" />
            </div>
            {PHOTOS.hall.caption && (
              <figcaption className="program-hero__tag">
                <T v={PHOTOS.hall.caption} />
              </figcaption>
            )}
          </figure>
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

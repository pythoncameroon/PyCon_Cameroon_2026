import ProgrammeSchedule from '../../components/ProgrammeSchedule';
import { EDITION_2026 } from '../../content/edition2026';
import { pageMetadata } from '../../lib/seo';
import { PageScope } from '../../components/ui';
import './agenda.css';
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

export const metadata = pageMetadata({
  title: `PyCon Cameroon 2026 Programme | ${EDITION_2026.city}`,
  description: `Review the PyCon Cameroon 2026 programme in ${EDITION_2026.city}, including Python talks, workshops and community sessions from ${EDITION_2026.dates.en}.`,
  path: '/agenda',
  absoluteTitle: true,
});

export default function ProgrammePage() {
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

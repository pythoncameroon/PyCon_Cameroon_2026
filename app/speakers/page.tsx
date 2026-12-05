import Link from 'next/link';
import { Arrow } from '../../components/Mark';
import { Figure, Head, PageIntro, PageScope } from '../../components/ui';
import { PHOTOS } from '../../content/edition2026';
import { LINKS, SITE, STATUS, UPDATES_SUBJECT } from '../../lib/site';
import { pageMetadata } from '../../lib/seo';
import '../pages.css';
import { T } from '../../components/T';

export const metadata = pageMetadata({
  title: 'Speakers & Call for Proposals',
  description: 'The PyCon Cameroon 2027 speakers in Douala are announced after the call for proposals. See the submission status, talk formats and languages.',
  path: '/speakers',
});

export default function SpeakersPage() {
  return (
    <PageScope name="inner">
      <PageIntro
        variant="paper"
        label={<T en="Speakers" fr="Intervenants" />}
        title={{ en: 'Your talk\nhere, in Douala', fr: 'Ta conférence\nici, à Douala' }}
        lede={
          <p>
            <T
              en="2027 speakers are chosen from a public call for proposals. The line-up is announced here once the selection is made."
              fr="Les intervenants 2027 sont choisis par un appel à propositions public. La liste sera annoncée ici une fois la sélection faite."
            />
          </p>
        }
      >
        <div className="sp-intro__faces">
          {[PHOTOS.hands, PHOTOS.workshops, PHOTOS.notes].map((photo) => (
            <Figure key={photo.src} photo={photo} ratio="3 / 4" caption={false} sizes="16vw" />
          ))}
        </div>
      </PageIntro>

      <section id="cfp" className="section wrap cfp" aria-labelledby="cfp-title">
        <div className="cfp__card" data-reveal>
          <div>
            <span className="tag tag--soon">{STATUS.cfp === 'open' ? <T en="Open now" fr="Ouvert" /> : <T en="Opens soon" fr="Ouvre bientôt" />}</span>
            <h2 className="h2" id="cfp-title">
              <T en="Call for proposals" fr="Appel à propositions" />
            </h2>
          </div>
          <div className="cfp__body">
            <p className="lede">
              <T
                en="You don’t need a novel discovery. Tell us what you built, what broke, or what took far too long to figure out."
                fr="Pas besoin d’une découverte inédite. Raconte-nous ce que tu as construit, ce qui a cassé, ou ce qui t’a pris beaucoup trop de temps à comprendre."
              />
            </p>
            <ul className="cfp__list">
              <li>
                <T
                  en={<><strong>Talks</strong> of about 30 minutes, <strong>workshops</strong> of about an hour, and short lightning talks.</>}
                  fr={<><strong>Des conférences</strong> d’environ 30 minutes, <strong>des ateliers</strong> d’environ une heure, et de courts lightning talks.</>}
                />
              </li>
              <li>
                <T
                  en={<>In <strong>English, French or both</strong>. In 2026, ten sessions switched between the two.</>}
                  fr={<>En <strong>anglais, en français ou les deux</strong>. En 2026, dix sessions passaient de l’une à l’autre.</>}
                />
              </li>
              <li>
                <T
                  en={<><strong>First-time speakers</strong> are welcome; ask us for a reviewer to read your draft.</>}
                  fr={<><strong>Les nouveaux intervenants</strong> sont les bienvenus ; demande-nous un relecteur pour lire ton brouillon.</>}
                />
              </li>
              <li>
                <T
                  en="Speakers from outside Cameroon can ask for an invitation letter for their visa."
                  fr="Les intervenants venant de l’étranger peuvent demander une lettre d’invitation pour leur visa."
                />
              </li>
            </ul>
            <div className="actions">
              <a className="btn btn--taxi" href={LINKS.mail('Tell me when the PyCon Cameroon 2027 CFP opens')}>
                <T en="Tell me when it opens" fr="Préviens-moi à l’ouverture" /> <Arrow />
              </a>
              <a className="link" href={LINKS.mail(UPDATES_SUBJECT)}>
                <T en="Follow the community channels" fr="Suis les canaux de la communauté" /> <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section sp-all-speakers" aria-labelledby="all-title">
        <div className="wrap">
          <Head
            label={<T en={`${SITE.year} speakers`} fr={`Intervenants ${SITE.year}`} />}
            id="all-title"
            title={<T en="The line-up is coming soon" fr="La liste arrive bientôt" />}
            aside={
              <Link className="link" href="/report/2026">
                <T en="See who spoke in 2026" fr="Vois qui est intervenu en 2026" /> <Arrow />
              </Link>
            }
          />
          <p className="lede soon-lede">
            <T
              en="Keynotes and speakers are announced here after the call for proposals. Sign up and we will tell you when the first names are out."
              fr="Les keynotes et les intervenants seront annoncés ici après l’appel à propositions. Inscris-toi et on te préviendra dès les premiers noms."
            />
          </p>
          <div className="actions soon-actions">
            <a className="btn btn--taxi" href={LINKS.mail(UPDATES_SUBJECT)}>
              <T en="Sign up for updates" fr="Inscris-toi pour être prévenu" /> <Arrow />
            </a>
          </div>
          <aside className="sp-cfp-cta" aria-labelledby="sp-cfp-cta-title" data-reveal>
            <div className="sp-cfp-cta__copy">
              <p className="sp-cfp-cta__eyebrow mono">PyCon Cameroon 2027 · Douala</p>
              <h3 className="sp-cfp-cta__title" id="sp-cfp-cta-title">
                <T en="Have a story to share?" fr="Une histoire à partager ?" />
              </h3>
              <p className="sp-cfp-cta__body">
                {STATUS.cfp === 'open' ? (
                  <T
                    en="We’d love to hear what you’re building, learning, or figuring out. Get in touch about sharing it at PyCon Cameroon."
                    fr="On adorerait savoir ce que tu construis, ce que tu apprends ou ce que tu cherches à comprendre. Écris-nous pour le partager à PyCon Cameroon."
                  />
                ) : STATUS.cfp === 'closed' ? (
                  <T
                    en="The 2027 call for proposals has closed. Get in touch and we’ll let you know when the next opportunity opens."
                    fr="L’appel à propositions 2027 est clos. Écris-nous et on te préviendra dès la prochaine occasion."
                  />
                ) : (
                  <T
                    en="The call for proposals opens soon. Get in touch about your idea and we’ll let you know when submissions begin."
                    fr="L’appel à propositions ouvre bientôt. Parle-nous de ton idée et on te préviendra dès l’ouverture des soumissions."
                  />
                )}
              </p>
            </div>
            <a
              className="btn"
              href={LINKS.mail(
                STATUS.cfp === 'closed'
                  ? 'Future PyCon Cameroon call for proposals'
                  : 'PyCon Cameroon 2027 speaker proposal',
              )}
            >
              {STATUS.cfp === 'closed' ? (
                <T en="Hear about future calls" fr="Préviens-moi des prochains appels" />
              ) : (
                <T en="Ask about proposing a talk" fr="Demande comment proposer une conférence" />
              )}{' '}
              <Arrow />
            </a>
          </aside>
        </div>
      </section>
    </PageScope>
  );
}

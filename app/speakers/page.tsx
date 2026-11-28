import Link from 'next/link';
import { Arrow } from '../../components/Mark';
import SpeakerWall from '../../components/SpeakerWall';
import { Figure, Head, PageIntro, PageScope } from '../../components/ui';
import { KEYNOTES_2026 } from '../../content/edition2026';
import { LINKS, STATUS } from '../../lib/site';
import { pageMetadata } from '../../lib/seo';
import '../pages.css';
import { T } from '../../components/T';

export const metadata = pageMetadata({
  title: 'Speakers & Call for Proposals',
  description: 'Explore the PyCon Cameroon 2027 call for proposals in Douala, submission status, talk formats, languages, and speakers from the 2026 conference.',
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
              en="2027 speakers are chosen from a public call for proposals. Until then, here are the thirty-four people who took the stage in Yaoundé."
              fr="Les intervenants 2027 sont choisis par un appel à propositions public. En attendant, voici les trente-quatre personnes qui sont montées sur scène à Yaoundé."
            />
          </p>
        }
      >
        <div className="sp-intro__faces">
          {KEYNOTES_2026.map((k) => (
            <Figure key={k.name} photo={k.photo} ratio="3 / 4" caption={false} top sizes="16vw" />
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
              <Link className="link" href="/#updates">
                <T en="Follow the community channels" fr="Suis les canaux de la communauté" /> <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section sp-keynotes" aria-labelledby="kn-title">
        <div className="wrap">
          <Head
            label={<T en="2026 keynotes" fr="Keynotes 2026" />}
            id="kn-title"
            title={<T en="One voice to open each day" fr="Une voix pour ouvrir chaque journée" />}
          />
          <div className="sp-kn">
            {KEYNOTES_2026.map((k, i) => (
              <article key={k.name} className="sp-kn__item" data-reveal>
                <Figure photo={k.photo} ratio="4 / 5" caption={false} top parallax sizes="(min-width: 900px) 30vw, 100vw" />
                <div className="sp-kn__text">
                  <p className="mono sp-kn__meta">
                    0{i + 1} · <T v={k.day} /> · {k.lang === 'FR' ? <T en="In French" fr="En français" /> : <T en="In English" fr="En anglais" />}
                  </p>
                  <h3 className="h3">{k.name}</h3>
                  <p className="muted">{k.role}</p>
                  <p className="serif sp-kn__talk">“{k.talk}”</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section sp-all-speakers" aria-labelledby="all-title">
        <div className="wrap">
          <Head
            label={<T en="Everyone else" fr="Tous les autres" />}
            id="all-title"
            title={<T en="The 2026 speakers" fr="Les intervenants 2026" />}
            aside={
              <a className="link" href="https://cm.pycon.org/2026/en/speakers" target="_blank" rel="noreferrer">
                <T en="Profiles on the 2026 site" fr="Les profils sur le site 2026" /> <Arrow dir="out" />
              </a>
            }
          />
          <SpeakerWall />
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

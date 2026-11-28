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
        label="Speakers"
        title={'Your talk\nhere, in Douala'}
        lede={
          <p>
            2027 speakers are chosen from a public call for proposals. Until then, here are the thirty-four people who
            took the stage in Yaoundé.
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
            <span className="tag tag--soon">{STATUS.cfp === 'open' ? 'Open now' : 'Opens soon'}</span>
            <h2 className="h2" id="cfp-title">
              Call for proposals
            </h2>
          </div>
          <div className="cfp__body">
            <p className="lede">You don’t need a novel discovery. Tell us what you built, what broke, or what took far too long to figure out.</p>
            <ul className="cfp__list">
              <li>
                <strong>Talks</strong> of about 30 minutes, <strong>workshops</strong> of about an hour, and short lightning talks.
              </li>
              <li>
                In <strong>English, French or both</strong>. In 2026, ten sessions switched between the two.
              </li>
              <li>
                <strong>First-time speakers</strong> are welcome; ask us for a reviewer to read your draft.
              </li>
              <li>Speakers from outside Cameroon can ask for an invitation letter for their visa.</li>
            </ul>
            <div className="actions">
              <a className="btn btn--taxi" href={LINKS.mail('Tell me when the PyCon Cameroon 2027 CFP opens')}>
                Tell me when it opens <Arrow />
              </a>
              <Link className="link" href="/#updates">
                Follow the community channels <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section sp-keynotes" aria-labelledby="kn-title">
        <div className="wrap">
          <Head label="2026 keynotes" id="kn-title" title="One voice to open each day" />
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
            label="Everyone else"
            id="all-title"
            title="The 2026 speakers"
            aside={
              <a className="link" href="https://cm.pycon.org/2026/en/speakers" target="_blank" rel="noreferrer">
                Profiles on the 2026 site <Arrow dir="out" />
              </a>
            }
          />
          <SpeakerWall />
          <aside className="sp-cfp-cta" aria-labelledby="sp-cfp-cta-title" data-reveal>
            <div className="sp-cfp-cta__copy">
              <p className="sp-cfp-cta__eyebrow mono">PyCon Cameroon 2027 · Douala</p>
              <h3 className="sp-cfp-cta__title" id="sp-cfp-cta-title">
                Have a story to share?
              </h3>
              <p className="sp-cfp-cta__body">
                {STATUS.cfp === 'open'
                  ? 'We’d love to hear what you’re building, learning, or figuring out. Get in touch about sharing it at PyCon Cameroon.'
                  : STATUS.cfp === 'closed'
                    ? 'The 2027 call for proposals has closed. Get in touch and we’ll let you know when the next opportunity opens.'
                    : 'The call for proposals opens soon. Get in touch about your idea and we’ll let you know when submissions begin.'}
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
              {STATUS.cfp === 'closed' ? 'Hear about future calls' : 'Ask about proposing a talk'} <Arrow />
            </a>
          </aside>
        </div>
      </section>
    </PageScope>
  );
}

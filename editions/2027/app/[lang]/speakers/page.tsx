import { Arrow } from '../../../components/Mark';
import { Figure, PageIntro, PageScope } from '../../../components/ui';
import { PHOTOS } from '../../../content/edition2026';
import { LINKS, SITE, STATUS } from '../../../lib/site';
import { pageMetadata } from '../../../lib/seo';
import '../pages.css';
import { T } from '../../../components/T';

export const generateMetadata = pageMetadata({
  title: 'Speakers',
  description: 'The call for speakers for PyCon Cameroon 2027 in Douala, 26–28 August 2027, will be announced soon.',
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
              en="PyCon Cameroon 2027 takes place in Douala from 26 to 28 August. Speakers are chosen through a public call, announced here soon."
              fr="PyCon Cameroon 2027 a lieu à Douala du 26 au 28 août. Les intervenants sont choisis par un appel public, annoncé ici bientôt."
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
            <span className="tag tag--soon">{STATUS.cfp === 'open' ? <T en="Open now" fr="Ouvert" /> : <T en="Coming soon" fr="Bientôt" />}</span>
            <h2 className="h2" id="cfp-title">
              <T en="Call for speakers" fr="Appel à intervenants" />
            </h2>
          </div>
          <div className="cfp__body">
            <p className="lede">
              <T
                en={`The call for speakers for PyCon Cameroon ${SITE.year} will be announced soon. Talks, workshops and lightning talks, in English or in French.`}
                fr={`L’appel à intervenants de PyCon Cameroon ${SITE.year} sera annoncé bientôt. Conférences, ateliers et lightning talks, en anglais ou en français.`}
              />
            </p>
            <div className="actions">
              <a className="btn btn--taxi" href={LINKS.mail(`Tell me when the PyCon Cameroon ${SITE.year} call for speakers opens`)}>
                <T en="Tell me when it opens" fr="Préviens-moi à l’ouverture" /> <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageScope>
  );
}

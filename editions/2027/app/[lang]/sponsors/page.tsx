import { Arrow } from '../../../components/Mark';
import { PageScope } from '../../../components/ui';
import SponsorsThanks from '../../../components/SponsorsThanks';
import { Title as WeaveTitle, Weave } from '../../../components/Weave';
import { LINKS, SITE } from '../../../lib/site';
import { pageMetadata } from '../../../lib/seo';
import '../pages.css';
import { T } from '../../../components/T';

export const generateMetadata = pageMetadata({
  title: 'Sponsorship',
  description: 'The call for sponsors for PyCon Cameroon 2027 in Douala, 26–28 August 2027, will be launched soon. Write to the organisers to be told first.',
  path: '/sponsors',
});

const SPONSOR_SUBJECT = `Tell me when the PyCon Cameroon ${SITE.year} call for sponsors opens`;

export default function SponsorsPage() {
  return (
    <PageScope name="inner">
      <section className="sponsor-cover" aria-labelledby="sp-title">
        <Weave className="sponsor-cover__weave" accent />
        <div className="wrap sponsor-cover__in">
          <h1 className="h1" id="sp-title">
            <span className="line-mask">
              <span data-hero-line><T en="Put your name" fr="Votre nom" /></span>
            </span>
            <span className="line-mask">
              <span data-hero-line><T en="on PyCon" fr="sur PyCon" /></span>
            </span>
            <span className="line-mask">
              <span data-hero-line>Cameroon {SITE.year}</span>
            </span>
          </h1>
          <div className="sponsor-cover__foot" data-hero>
            <p className="lede">
              <T
                en={`The call for sponsors for PyCon Cameroon ${SITE.year} will be launched soon. The conference takes place in Douala from 26 to 28 August ${SITE.year}.`}
                fr={`L’appel à sponsors de PyCon Cameroon ${SITE.year} sera lancé bientôt. La conférence a lieu à Douala du 26 au 28 août ${SITE.year}.`}
              />
            </p>
            <div className="actions">
              <a className="btn sponsor-cover__btn" href={LINKS.mail(SPONSOR_SUBJECT)}>
                <T en="Tell me when it opens" fr="Prévenez-moi à l’ouverture" /> <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <SponsorsThanks />

      <section className="finale sponsor-final-cta f-river" aria-labelledby="sponsor-final-title">
        <div className="wrap finale__in sponsor-final-cta__in">
          <div className="sponsor-final-cta__heading" data-reveal>
            <Weave className="sponsor-final-cta__weave" accent />
            <WeaveTitle
              id="sponsor-final-title"
              lead={<T en="Shape the future" fr="Façonnez l’avenir" />}
              main={<T en="of Python in Cameroon." fr="de Python au Cameroun." />}
              className="finale__title sponsor-final-cta__title"
            />
          </div>
          <div className="finale__side">
            <p className="finale__text sponsor-final-cta__text" data-reveal>
              <T
                en="Bring your organisation into the room with the developers, founders and students building with Python. Write to the organisers now and you will be the first to hear when the call opens."
                fr="Faites entrer votre organisation dans la salle, aux côtés des développeurs, fondateurs et étudiants qui construisent avec Python. Écrivez aux organisateurs dès maintenant : vous serez les premiers informés à l’ouverture de l’appel."
              />
            </p>
            <div className="finale__actions" data-reveal>
              <a className="wv-btn wv-btn--sun sponsor-final-cta__button" href={LINKS.mail(`Sponsoring PyCon Cameroon ${SITE.year}`)}>
                <T en="Write to the organisers" fr="Écrire aux organisateurs" /> <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageScope>
  );
}

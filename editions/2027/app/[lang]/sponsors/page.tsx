import { Arrow } from '../../../components/Mark';
import { Head, PageScope } from '../../../components/ui';
import SponsorPacks from '../../../components/sponsor-packs/SponsorPacks';
import PastSponsorsStrip from '../../../components/sponsor-packs/PastSponsorsStrip';
import { Title as WeaveTitle, Weave } from '../../../components/Weave';
import { LINKS, SITE } from '../../../lib/site';
import { pageMetadata } from '../../../lib/seo';
import '../pages.css';
import { T } from '../../../components/T';

export const generateMetadata = pageMetadata({
  title: 'Sponsorship',
  description: 'The call for sponsors for PyCon Cameroon 2027 in Douala, 26–28 August 2027, is open. Six sponsorship packs, in USD or FCFA: pick yours and write to the organisers.',
  path: '/sponsors',
});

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
                en={`The call for sponsors for PyCon Cameroon ${SITE.year} is open. The conference takes place in Douala from 26 to 28 August ${SITE.year}.`}
                fr={`L’appel à sponsors de PyCon Cameroon ${SITE.year} est ouvert. La conférence a lieu à Douala du 26 au 28 août ${SITE.year}.`}
              />
            </p>
            <div className="actions">
              <a className="btn sponsor-cover__btn" href="#packs">
                <T en="See the packs" fr="Voir les packs" /> <Arrow dir="down" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-packs-section section" id="packs" aria-labelledby="sp-packs-title">
        <div className="wrap">
          <Head
            id="sp-packs-title"
            label={<T en="Packs 2027" fr="Packs 2027" />}
            title={<T en="Six packs, limited places." fr="Six packs, places limitées." />}
          />
          <SponsorPacks />
          <p className="sp-packs__note">
            <T
              en="In-kind support (cloud credits, hardware, venues, travel, printing) is valued at the equivalent pack and carries the same benefits."
              fr="Un soutien en nature (crédits cloud, matériel, lieux, voyages, impression) est valorisé au pack équivalent et donne droit aux mêmes avantages."
            />{' '}
            <a href={LINKS.mail(`Sponsoring PyCon Cameroon ${SITE.year}`)}>{SITE.email}</a>
          </p>
        </div>
      </section>

      <PastSponsorsStrip />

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
                en="Bring your organisation into the room with the developers, founders and students building with Python. Pick your pack and write to the organisers."
                fr="Faites entrer votre organisation dans la salle, aux côtés des développeurs, fondateurs et étudiants qui construisent avec Python. Choisissez votre pack et écrivez aux organisateurs."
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

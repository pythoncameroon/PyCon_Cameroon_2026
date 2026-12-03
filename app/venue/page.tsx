import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '../../components/Mark';
import { Out, Title, Weave } from '../../components/Weave';
import { EDITION_2026 } from '../../content/edition2026';
import { SIGHTS } from '../../content/douala';
import { LINKS, SITE } from '../../lib/site';
import { pageMetadata } from '../../lib/seo';
import { PageScope } from '../../components/ui';
import { T } from '../../components/T';
import '../pages.css';
import './venue.css';

const SIGHT_PHOTOS = {
  'La Nouvelle Liberté': {
    src: '/venue/nouvelle-liberte.webp',
    alt: 'La Nouvelle Liberté sculpture at the Deïdo roundabout in Douala',
    author: 'Alessandro Aceri',
    source: 'https://commons.wikimedia.org/wiki/File:Nouvelle_Libert%C3%A9_01.JPG',
  },
  'La Pagode': {
    src: '/venue/pagode-douala.webp',
    alt: 'La Pagode, the historic Bell palace in Bonanjo, Douala',
    author: 'Guillaume WA',
    source: 'https://commons.wikimedia.org/wiki/File:Pagode_Douala.JPG',
  },
  'Cathédrale Saints-Pierre-et-Paul': {
    src: '/venue/cathedrale-douala.webp',
    alt: 'Saint Peter and Saint Paul Cathedral in Douala',
    author: 'Guillaume WA',
    source: 'https://commons.wikimedia.org/wiki/File:Cathedrale_St_Pierre_et_St_Paul.JPG',
  },
  'The Wouri waterfront': {
    src: '/venue/wouri-bridge.webp',
    alt: 'The Wouri Bridge crossing the river in Douala',
    author: 'Happyraph',
    source: 'https://commons.wikimedia.org/wiki/File:PONT_SUR_LE_WOURI.jpg',
  },
} as const;
const LICENSE_URL = 'https://creativecommons.org/licenses/by-sa/3.0/';
const FEATURED_SIGHTS = SIGHTS.filter((sight) => sight.name.en in SIGHT_PHOTOS);
const MORE_SIGHTS = SIGHTS.filter((sight) => !(sight.name.en in SIGHT_PHOTOS));

/**
 * Same contract as T (data-l + lang, shown by globals.css) but with unstyled <bdi> wrappers: T's <span>s would
 * pick up `.v-location__details li span`, the mono numeral style, in venue.css.
 */
function Bi({ en, fr }: { en: string; fr: string }) {
  return (
    <>
      <bdi data-l="en" lang="en">
        {en}
      </bdi>
      <bdi data-l="fr" lang="fr">
        {fr}
      </bdi>
    </>
  );
}

export const metadata = pageMetadata({
  title: `Venue and Travel in ${SITE.city}`,
  description: `Plan for PyCon Cameroon ${SITE.year} in ${SITE.city}: venue updates, arrival guidance and ideas for exploring the host city.`,
  path: '/venue',
});

export default function VenuePage() {
  return (
    <PageScope name="inner venue">
      <div className="venue-page">
        <section className="v-hero f-river" aria-labelledby="venue-page-title">
          <Weave accent className="wv-corner wv-corner--tr" />
          <div className="wrap v-hero__in">
            <div className="v-hero__copy">
              <p className="wv-stk wv-stk--sun v-hero__stamp">PyCon Cameroon · {SITE.year}</p>
              <Title id="venue-page-title" as="h1" lead={<T en="Meet us in" fr="Retrouve-nous à" />} main={`${SITE.city}.`} className="v-hero__title" />
              <p className="v-hero__lede">
                <T
                  en={<>Cameroon’s Python community comes together in {SITE.city} for talks, hands-on workshops and the people
                building what comes next.</>}
                  fr={<>La communauté Python du Cameroun se retrouve à {SITE.city} pour des présentations, des ateliers pratiques et les personnes qui construisent la suite.</>}
                />
              </p>
              <ul className="v-hero__facts" aria-label="Conference details">
                <li>{SITE.dates ? <T v={SITE.dates.label} /> : <T en={`${SITE.year} · dates to be announced`} fr={`${SITE.year} · dates à annoncer`} />}</li>
                <li><T en={`${SITE.region}, Cameroon`} fr="Région du Littoral, Cameroun" /></li>
              </ul>
              <Link className="wv-btn wv-btn--sun v-hero__map" href="/#updates">
                <T en="Get venue updates" fr="Recevoir les infos sur le lieu" /> <Out />
              </Link>
            </div>
            <figure className="v-hero__city-art">
              <Image
                className="v-hero__statue"
                src="/hero/statue.webp"
                alt="Blue-toned artwork of La Nouvelle Liberté, the metal sculpture of a figure holding a globe overhead"
                width={632}
                height={1514}
                priority
                sizes="(min-width: 960px) 22vw, 52vw"
              />
              <figcaption>
                <span>La Nouvelle Liberté</span>
                <span className="mono">DEÏDO · DOUALA</span>
              </figcaption>
              <span className="wv-stk wv-stk--paper v-hero__city-tag"><T en="Host city" fr="Ville hôte" /></span>
            </figure>
          </div>
        </section>

        <section className="section v-location f-paper" aria-labelledby="v-location-title">
          <div className="wrap">
            <header className="v-section-head" data-reveal>
              <p className="eyebrow"><T en="The place we’ll meet" fr="Là où l’on se retrouvera" /></p>
              <Title id="v-location-title" lead={<T en="Conference" fr="Le lieu de la" />} main={<T en="location." fr="conférence." />} />
            </header>

            <div className="v-location__grid">
              <div className="v-location__copy" data-reveal>
                <div className="v-address">
                  <span className="v-address__eyebrow mono">PyCon Cameroon {SITE.year}</span>
                  {SITE.venue ? (
                    <>
                      <h3>{SITE.venue.name}</h3>
                      <address>{SITE.venue.address}</address>
                      <a className="wv-btn wv-btn--ink" href={SITE.venue.mapsUrl} target="_blank" rel="noreferrer">
                        <T en="Open in Google Maps" fr="Ouvrir dans Google Maps" /> <Out />
                      </a>
                    </>
                  ) : (
                    <>
                      <h3><T en="Venue to be announced" fr="Lieu à annoncer" /></h3>
                      <p className="v-address__copy">
                        <T
                          en={<>PyCon Cameroon {SITE.year} is coming to {SITE.city}. We’ll publish the venue name, street address
                        and map as soon as they’re confirmed.</>}
                          fr={<>PyCon Cameroon {SITE.year} arrive à {SITE.city}. Nous publierons le nom du lieu, l’adresse et le plan dès qu’ils seront confirmés.</>}
                        />
                      </p>
                      <Link className="wv-btn wv-btn--ink" href="/#updates">
                        <T en="Get announcement updates" fr="Être prévenu de l’annonce" /> <Out />
                      </Link>
                    </>
                  )}
                </div>

                <div className="v-location__details">
                  <p>
                    {SITE.venue ? (
                      <T
                        en="Use the details above to plan your visit. We’ll add any further access and on-site information as it is confirmed."
                        fr="Utilise les informations ci-dessus pour préparer ta visite. Nous ajouterons les autres informations d’accès et sur place dès qu’elles seront confirmées."
                      />
                    ) : (
                      <T
                        en="When the venue is confirmed, this page will include directions, access information and the facilities available to attendees."
                        fr="Une fois le lieu confirmé, cette page indiquera l’itinéraire, les informations d’accès et les équipements à disposition des participants."
                      />
                    )}
                  </p>
                  <ul>
                    <li><span aria-hidden="true">01</span><Bi en="Exact address and map" fr="Adresse exacte et plan" /></li>
                    <li><span aria-hidden="true">02</span><Bi en="Arrival and transport guidance" fr="Conseils d’arrivée et de transport" /></li>
                    <li><span aria-hidden="true">03</span><Bi en="Accessibility and on-site facilities" fr="Accessibilité et équipements sur place" /></li>
                  </ul>
                </div>
              </div>

              <aside className="v-location__note" data-reveal>
                <Weave accent />
                <span className="mono">{SITE.year} · DOUALA</span>
                <strong>
                  {SITE.venue ? (
                    <T en={`See you at ${SITE.venue.name}.`} fr={`On se voit à ${SITE.venue.name}.`} />
                  ) : (
                    <T en="We’re choosing a place for the whole community." fr="Nous choisissons un lieu pour toute la communauté." />
                  )}
                </strong>
                <p>
                  {SITE.venue ? (
                    <T
                      en="Find the venue address, map and visitor details in the location panel."
                      fr="Retrouve l’adresse du lieu, le plan et les infos visiteurs dans le panneau du lieu."
                    />
                  ) : (
                    <T
                      en="Venue details will be published here once confirmed by the organizers."
                      fr="Les détails du lieu seront publiés ici une fois confirmés par les organisateurs."
                    />
                  )}
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section className="section v-trip f-night" id="trip" aria-labelledby="v-trip-title">
          <Weave className="wv-corner wv-corner--tl" />
          <div className="wrap">
            <header className="v-section-head v-section-head--center" data-reveal>
              <p className="eyebrow"><T en="Visitor guide" fr="Guide du visiteur" /> · {SITE.year}</p>
              <Title id="v-trip-title" lead={<T en="Plan your" fr="Prépare ton" />} main={<T en="trip." fr="voyage." />} />
            </header>

            <div className="v-trip__grid" data-stagger>
              <article className="v-trip-card v-trip-card--stay">
                <span className="v-trip-card__number mono"><T en="01 / STAY" fr="01 / SÉJOUR" /></span>
                <h3><T en="Accommodation" fr="Hébergement" /></h3>
                <p>
                  <T
                    en={<>We’ll share recommended hotels near the conference venue and any attendee rates after the location is
                  confirmed.</>}
                    fr="Nous partagerons les hôtels recommandés près du lieu de la conférence et les éventuels tarifs participants une fois le lieu confirmé."
                  />
                </p>
                <p className="v-trip-card__aside">
                  <T
                    en={<>Douala has options across a range of budgets. Check back here for the 2027 partner list and booking
                  details.</>}
                    fr="Douala offre des options pour tous les budgets. Reviens ici pour la liste des partenaires 2027 et les détails de réservation."
                  />
                </p>
              </article>

              <article className="v-trip-card v-trip-card--arrival">
                <span className="v-trip-card__number mono"><T en="02 / ARRIVAL" fr="02 / ARRIVÉE" /></span>
                <h3><T en="Getting there" fr="Comment venir" /></h3>
                <ul className="v-arrivals">
                  <li>
                    <strong><T en="By air" fr="En avion" /></strong>
                    <span><T en="Douala International Airport (DLA) serves the city and international arrivals." fr="L’aéroport international de Douala (DLA) dessert la ville et accueille les arrivées internationales." /></span>
                  </li>
                  <li>
                    <strong><T en="By road" fr="Par la route" /></strong>
                    <span><T en="Intercity coaches connect Douala with Yaoundé and other major cities." fr="Des cars interurbains relient Douala à Yaoundé et aux autres grandes villes." /></span>
                  </li>
                  <li>
                    <strong><T en="In town" fr="En ville" /></strong>
                    <span><T en="Local taxis and ride-hailing services are common ways to get around." fr="Les taxis locaux et les applis de VTC sont des moyens courants de se déplacer." /></span>
                  </li>
                </ul>
                <p className="v-trip-card__aside">
                  <T
                    en="We’ll add venue-specific routes and arrival tips when the location is announced."
                    fr="Nous ajouterons les itinéraires vers le lieu et des conseils d’arrivée dès que le lieu sera annoncé."
                  />
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section v-explore f-sun" aria-labelledby="v-explore-title">
          <Weave accent className="wv-corner wv-corner--tr" />
          <div className="wrap">
            <header className="v-section-head v-explore__head" data-reveal>
              <div>
                <p className="eyebrow"><T en="Make time for the city" fr="Prends le temps de découvrir la ville" /></p>
                <Title id="v-explore-title" lead="Explore" main="Douala." />
              </div>
              <p className="v-explore__intro">
                <T
                  en="Cameroon’s port city is full of art, markets and stories along the Wouri. Here are a few places to start."
                  fr="La ville portuaire du Cameroun regorge d’art, de marchés et d’histoires le long du Wouri. Voici quelques endroits pour commencer."
                />
              </p>
            </header>

            <div className="v-sight-grid" data-stagger>
              {FEATURED_SIGHTS.map((sight, index) => {
                const photo = SIGHT_PHOTOS[sight.name.en as keyof typeof SIGHT_PHOTOS];
                return (
                  <article className="v-sight-card" key={sight.name.en}>
                    <figure className="v-sight-card__photo">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1100px) 25vw, (min-width: 680px) 50vw, 100vw" />
                      <figcaption className="wv-stk wv-stk--paper"><T v={sight.area} /></figcaption>
                    </figure>
                    <div className="v-sight-card__copy">
                      <span className="v-sight-card__number mono">{String(index + 1).padStart(2, '0')}</span>
                      <h3><T v={sight.name} /></h3>
                      <p><T v={sight.body} /></p>
                      <a className="v-sight-card__map" href={sight.maps} target="_blank" rel="noreferrer">
                        <T en="Map" fr="Carte" /> <Arrow dir="out" />
                      </a>
                      <p className="v-sight-card__credit">
                        <T en="Photo:" fr="Photo :" /> <a href={photo.source} target="_blank" rel="noreferrer">{photo.author} / Wikimedia Commons</a>
                        {' · '}
                        <a href={LICENSE_URL} target="_blank" rel="noreferrer">CC BY-SA 3.0</a>
                        {' · '}
                        <T en="cropped" fr="recadrée" />
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {MORE_SIGHTS.length > 0 && (
              <ul className="v-sight-more" aria-label="More places to explore">
                {MORE_SIGHTS.map((sight) => (
                  <li key={sight.name.en}>
                    <span><T v={sight.name} /></span>
                    <a href={sight.maps} target="_blank" rel="noreferrer" aria-label={`Find ${sight.name.en} on Google Maps`}>
                      <T en="Map" fr="Carte" /> <Arrow dir="out" />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <a className="wv-btn wv-btn--ink v-explore__cta" href="https://www.destinationdouala.com/" target="_blank" rel="noreferrer">
              <T en="Discover more of Douala" fr="En découvrir plus sur Douala" /> <Out />
            </a>

            <div className="v-explore__archive">
              <p>
                <T
                  en={<>Last year, PyCon Cameroon brought the community together in {EDITION_2026.city}.</>}
                  fr={<>L’an dernier, PyCon Cameroon a rassemblé la communauté à {EDITION_2026.city}.</>}
                />
              </p>
              <a className="link" href={LINKS.report2026} target="_blank" rel="noreferrer">
                <T en="Read the 2026 event report" fr="Lire le bilan de l’édition 2026" /> <Out />
              </a>
            </div>
          </div>
        </section>
      </div>
    </PageScope>
  );
}

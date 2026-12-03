/*
THESIS: The Attend page is an editorial travel dossier, not a generic FAQ.
OWN-WORLD: Inherit Woven in Douala: warm paper, navy, Wouri blue, taxi yellow, Inter display, and credited Douala photography.
STORY: Local and international attendees see current conference status, find travel guidance, and reach official sources.
FIRST VIEWPORT: A deep-navy cover pairs “Coming to Douala” with a credited portrait and four live status facts; a ruled index leads into wide editorial chapters and historical ticket prices.
FORM: Travel dossier, selected by the user in surface round c61e80db; code-led.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
*/

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '../../components/Mark';
import { Weave } from '../../components/Weave';
import { LINKS, SITE, STATUS } from '../../lib/site';
import { pageMetadata } from '../../lib/seo';
import { PageScope } from '../../components/ui';
import { T, type L } from '../../components/T';
import '../pages.css';
import './attend.css';

export const metadata = pageMetadata({
  title: 'Attend',
  description: 'Plan your visit to PyCon Cameroon 2027 in Douala with ticket and financial aid updates, visa guidance, health information and travel advice.',
  path: '/attend',
});

const INDEX: { id: string; label: L }[] = [
  { id: 'tickets', label: { en: 'Tickets', fr: 'Billets' } },
  { id: 'financial-aid', label: { en: 'Financial aid', fr: 'Aide financière' } },
  { id: 'visas', label: { en: 'Visas and letters', fr: 'Visas et lettres' } },
  { id: 'health', label: { en: 'Health', fr: 'Santé' } },
  { id: 'money', label: { en: 'Money and phones', fr: 'Argent et téléphone' } },
  { id: 'faq', label: { en: 'Questions', fr: 'Questions' } },
];

const RATES_2026: { name: L; price: L }[] = [
  { name: { en: 'Early bird', fr: 'Prévente' }, price: { en: '3,100', fr: '3 100' } },
  { name: { en: 'Normal', fr: 'Normal' }, price: { en: '5,100', fr: '5 100' } },
  { name: { en: 'On site', fr: 'Sur place' }, price: { en: '10,200', fr: '10 200' } },
];

const FAQ: { q: L; a: L }[] = [
  {
    q: { en: 'Do I need to know Python already?', fr: 'Faut-il déjà connaître Python ?' },
    a: {
      en: 'No. There are talks for people who started last month and for people who maintain libraries. Each session says who it is for.',
      fr: 'Non. Il y a des présentations pour celles et ceux qui ont commencé le mois dernier comme pour celles et ceux qui maintiennent des bibliothèques. Chaque session indique à qui elle s’adresse.',
    },
  },
  {
    q: { en: 'Is it in English or French?', fr: 'C’est en anglais ou en français ?' },
    a: {
      en: 'Both. Each session is labelled EN, FR or EN / FR, and the team speaks both. You can ask questions in either language.',
      fr: 'Les deux. Chaque session est étiquetée EN, FR ou EN / FR, et l’équipe parle les deux langues. Tu peux poser tes questions dans l’une ou l’autre.',
    },
  },
  {
    q: { en: 'Should I bring a laptop?', fr: 'Faut-il apporter un ordinateur portable ?' },
    a: {
      en: 'Yes, if you plan to join workshops. Bring a charger and an adapter for type C or E sockets.',
      fr: 'Oui, si tu comptes participer aux ateliers. Prends un chargeur et un adaptateur pour prises de type C ou E.',
    },
  },
  {
    q: { en: 'Is the venue accessible?', fr: 'Le lieu est-il accessible ?' },
    a: {
      en: 'The venue is not chosen yet. Accessibility is one of the things we check; tell us what you need and we will answer before you book.',
      fr: 'Le lieu n’est pas encore choisi. L’accessibilité fait partie de ce que nous vérifions ; dis-nous ce dont tu as besoin et nous te répondrons avant que tu réserves.',
    },
  },
];

const ticketStatus: L =
  STATUS.tickets === 'on-sale'
    ? { en: 'On sale', fr: 'En vente' }
    : STATUS.tickets === 'sold-out'
      ? { en: 'Sold out', fr: 'Complet' }
      : { en: 'Not on sale yet', fr: 'Pas encore en vente' };
const aidStatus: L =
  STATUS.financialAid === 'open'
    ? { en: 'Applications open', fr: 'Candidatures ouvertes' }
    : STATUS.financialAid === 'closed'
      ? { en: 'Applications closed', fr: 'Candidatures fermées' }
      : { en: 'Not open yet', fr: 'Pas encore ouverte' };

/**
 * Same contract as T (data-l + lang, shown by globals.css) but with unstyled <bdi> wrappers, for the two spots
 * where attend.css styles every descendant <span>: `.attend-cover__title span` (taxi yellow) and
 * `.attend-rates td span` (the small XAF unit).
 */
function Bi({ en, fr }: { en: ReactNode; fr: ReactNode }) {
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

export default function AttendPage() {
  return (
    <PageScope name="inner attend">
      <section className="attend-cover deep" aria-labelledby="attend-title">
        <Weave className="attend-cover__weave" accent />
        <div className="wrap attend-cover__in">
          <div className="attend-cover__intro">
            <h1 className="attend-cover__title" id="attend-title">
              <Bi en="Coming to" fr="Viens à" /> <span>Douala.</span>
            </h1>
            <p className="attend-cover__lede">
              <T
                en="Everything you need to plan the trip. What is not decided yet says so, and is updated here first."
                fr="Tout ce qu’il te faut pour préparer ton voyage. Ce qui n’est pas encore décidé est indiqué comme tel, et mis à jour ici en premier."
              />
            </p>
            <p className="attend-cover__edition mono">PyCon Cameroon · {SITE.year}</p>
            <a className="btn btn--taxi attend-cover__action" href="#tickets">
              <T en="Explore the guide" fr="Parcourir le guide" /> <Arrow />
            </a>
          </div>

          <figure className="attend-cover__photo">
            <div className="attend-cover__frame">
              <Image
                src="/venue/nouvelle-liberte.webp"
                alt="La Nouvelle Liberté sculpture at the Deïdo roundabout in Douala"
                fill
                priority
                sizes="(min-width: 960px) 38vw, 100vw"
              />
            </div>
            <figcaption>
              <span>La Nouvelle Liberté · Deïdo</span>
              <span>
                <T en="Photo:" fr="Photo :" /> <a href="https://commons.wikimedia.org/wiki/File:Nouvelle_Libert%C3%A9_01.JPG" target="_blank" rel="noreferrer">Alessandro Aceri</a>
                {' · '}
                <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>
              </span>
            </figcaption>
          </figure>

          <dl className="attend-cover__facts" aria-label={`${SITE.year} conference planning status`}>
            <div>
              <dt><T en="Dates" fr="Dates" /></dt>
              <dd>{SITE.dates ? <T v={SITE.dates.label} /> : <T en="To be announced" fr="À annoncer" />}</dd>
            </div>
            <div>
              <dt><T en="Venue" fr="Lieu" /></dt>
              <dd>{SITE.venue?.name ?? <T en="Being confirmed" fr="En cours de confirmation" />}</dd>
            </div>
            <div>
              <dt><T en="Tickets" fr="Billets" /></dt>
              <dd><T v={ticketStatus} /></dd>
            </div>
            <div>
              <dt><T en="Financial aid" fr="Aide financière" /></dt>
              <dd><T v={aidStatus} /></dd>
            </div>
          </dl>
        </div>
      </section>

      <nav className="attend-index wrap" aria-label="On this page">
        <p className="attend-index__title"><T en="In this guide" fr="Dans ce guide" /></p>
        <ol>
          {INDEX.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>
                <span><T v={item.label} /></span>
                <Arrow />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="wrap attend-guide">
        <section id="tickets" aria-labelledby="tickets-title" className="attend-chapter">
          <div className="attend-chapter__heading">
            <h2 className="attend-chapter__title" id="tickets-title"><T en="Tickets" fr="Billets" /></h2>
            <p className="attend-chapter__note">{SITE.year} · <T v={ticketStatus} /></p>
          </div>
          <div className="attend-chapter__body">
            <p className="attend-chapter__lead"><T en="Prices are announced with the dates." fr="Les prix sont annoncés en même temps que les dates." /></p>
            <p>
              <T
                en={<>In 2026, every ticket included all talks and workshops, coffee, lunch and conference swag. Those prices in
              CFA francs are kept here as a reference for the previous edition.</>}
                fr="En 2026, chaque billet comprenait toutes les présentations et tous les ateliers, le café, le déjeuner et les goodies de la conférence. Ces prix en francs CFA sont conservés ici comme référence de l’édition précédente."
              />
            </p>
            <table className="attend-rates">
              <caption>PyCon Cameroon 2026 · Yaoundé · XAF</caption>
              <thead>
                <tr><th scope="col"><T en="Ticket" fr="Billet" /></th><th scope="col"><T en="Price" fr="Prix" /></th></tr>
              </thead>
              <tbody>
                {RATES_2026.map((rate) => (
                  <tr key={rate.name.en}>
                    <th scope="row"><T v={rate.name} /></th>
                    <td><Bi en={rate.price.en} fr={rate.price.fr} /> <span>XAF</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link className="btn btn--taxi attend-chapter__action" href="/#updates">
              <T en="Tell me when tickets open" fr="Préviens-moi quand la billetterie ouvre" /> <Arrow />
            </Link>
          </div>
        </section>

        <section id="financial-aid" aria-labelledby="aid-title" className="attend-chapter">
          <div className="attend-chapter__heading">
            <h2 className="attend-chapter__title" id="aid-title"><T en="Financial aid" fr="Aide financière" /></h2>
            <p className="attend-chapter__note">{SITE.year} · <T v={aidStatus} /></p>
          </div>
          <div className="attend-chapter__body">
            <p className="attend-chapter__lead">
              <T
                en="Money should not be the reason you miss PyCon Cameroon."
                fr="L’argent ne devrait pas être la raison pour laquelle tu manques PyCon Cameroon."
              />
            </p>
            <p>
              <T
                en={<>In 2026, part of the budget paid for free tickets, hotel nights and travel to Yaoundé for speakers and grant
              recipients from other cities.</>}
                fr="En 2026, une partie du budget a financé des billets gratuits, des nuits d’hôtel et le voyage jusqu’à Yaoundé pour les intervenants et les bénéficiaires d’une aide venus d’autres villes."
              />
            </p>
            <p>
              <T
                en="For 2027, how to apply is announced with ticket sales."
                fr="Pour 2027, les modalités de candidature seront annoncées avec la mise en vente des billets."
              />
            </p>
          </div>
        </section>

        <section id="visas" aria-labelledby="visas-title" className="attend-chapter">
          <div className="attend-chapter__heading">
            <h2 className="attend-chapter__title" id="visas-title"><T en="Visas and invitation letters" fr="Visas et lettres d’invitation" /></h2>
            <p className="attend-chapter__note"><T en="Before you travel" fr="Avant de partir" /></p>
          </div>
          <div className="attend-chapter__body">
            <p>
              <T
                en={<>Visa requirements vary by nationality and passport type. Check your current requirements on the official
              Cameroon eVisa portal before booking. Apply early and follow the processing guidance shown there; avoid
              look-alike sites by checking the address ends in <strong>.cm</strong>.</>}
                fr={<>Les conditions de visa varient selon la nationalité et le type de passeport. Vérifie les conditions en vigueur sur le portail officiel eVisa du Cameroun avant de réserver. Fais ta demande tôt et suis les indications de traitement qui y figurent ; évite les sites imitateurs en vérifiant que l’adresse se termine par <strong>.cm</strong>.</>}
              />
            </p>
            <p>
              <T
                en="We send invitation letters to registered attendees and speakers. Ask early: embassies can be slow."
                fr="Nous envoyons des lettres d’invitation aux participants inscrits et aux intervenants. Demande-la tôt : les ambassades peuvent être lentes."
              />
            </p>
            <a className="attend-text-link" href={LINKS.evisa} target="_blank" rel="noreferrer">
              <T en="Open the official eVisa portal" fr="Ouvrir le portail officiel eVisa" /> <Arrow dir="out" />
            </a>
            <a className="attend-text-link" href={LINKS.mail('Invitation letter, PyCon Cameroon 2027')}>
              <T en="Request an invitation letter" fr="Demander une lettre d’invitation" /> <Arrow />
            </a>
          </div>
        </section>

        <section id="health" aria-labelledby="health-title" className="attend-chapter">
          <div className="attend-chapter__heading">
            <h2 className="attend-chapter__title" id="health-title"><T en="Health" fr="Santé" /></h2>
            <p className="attend-chapter__note"><T en="Before you travel" fr="Avant de partir" /></p>
          </div>
          <div className="attend-chapter__body attend-chapter__body--health">
            <p>
              <T
                en={<><strong>Yellow fever:</strong> Cameroon requires a vaccination certificate for travellers aged one year and older. Keep the original with your travel documents.</>}
                fr={<><strong>Fièvre jaune :</strong> le Cameroun exige un certificat de vaccination pour les voyageurs âgés d’un an et plus. Garde l’original avec tes documents de voyage.</>}
              />
            </p>
            <p>
              <T
                en={<><strong>Malaria:</strong> risk is present throughout the year. Ask a clinician about prevention before you travel, and bring repellent.</>}
                fr={<><strong>Paludisme :</strong> le risque est présent toute l’année. Demande conseil à un professionnel de santé sur la prévention avant de partir, et emporte un répulsif.</>}
              />
            </p>
            <p>
              <T
                en="Drink bottled or filtered water. Douala is hot and humid; carry water during the day."
                fr="Bois de l’eau en bouteille ou filtrée. Douala est chaude et humide ; garde de l’eau sur toi pendant la journée."
              />
            </p>
            <a className="attend-text-link" href="https://www.who.int/travel-advice" target="_blank" rel="noreferrer">
              <T en="Check WHO travel advice" fr="Consulter les conseils aux voyageurs de l’OMS" /> <Arrow dir="out" />
            </a>
          </div>
        </section>

        <section id="money" aria-labelledby="money-title" className="attend-chapter">
          <div className="attend-chapter__heading">
            <h2 className="attend-chapter__title" id="money-title"><T en="Money and phones" fr="Argent et téléphone" /></h2>
            <p className="attend-chapter__note"><T en="In Douala" fr="À Douala" /></p>
          </div>
          <div className="attend-chapter__body">
            <p>
              <T
                en={<>The currency is the Central African CFA franc (XAF). Cash is still king in taxis and markets; cards work in
              larger hotels and shops. ATMs are common in Akwa and Bonanjo.</>}
                fr="La monnaie est le franc CFA d’Afrique centrale (XAF). Le liquide reste roi dans les taxis et sur les marchés ; les cartes fonctionnent dans les grands hôtels et magasins. Les distributeurs sont nombreux à Akwa et Bonanjo."
              />
            </p>
            <p>
              <T
                en={<>Mobile money (MTN MoMo, Orange Money) is how most people pay each other. A local SIM card is cheap and needs
              your passport to register.</>}
                fr="Le mobile money (MTN MoMo, Orange Money) est le moyen le plus courant de se payer entre particuliers. Une carte SIM locale coûte peu et ton passeport est nécessaire pour l’enregistrer."
              />
            </p>
            <dl className="attend-local-facts">
              <div><dt><T en="Airport" fr="Aéroport" /></dt><dd><T en="Douala International · DLA" fr="Aéroport international de Douala · DLA" /></dd></div>
              <div><dt><T en="Currency" fr="Monnaie" /></dt><dd><T en="CFA franc · XAF" fr="Franc CFA · XAF" /></dd></div>
            </dl>
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-title" className="attend-chapter attend-chapter--faq">
          <div className="attend-chapter__heading">
            <h2 className="attend-chapter__title" id="faq-title"><T en="Questions" fr="Questions" /></h2>
            <p className="attend-chapter__note"><T en="A few useful answers" fr="Quelques réponses utiles" /></p>
          </div>
          <div className="attend-chapter__body">
            <div className="attend-faq">
              {FAQ.map((item) => (
                <details key={item.q.en}>
                  <summary>
                    <T v={item.q} />
                    <span className="attend-faq__icon" aria-hidden="true" />
                  </summary>
                  <p><T v={item.a} /></p>
                </details>
              ))}
            </div>
            <p className="attend-contact"><T en="Anything else?" fr="Autre chose ?" /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
        </section>
      </div>
    </PageScope>
  );
}

import Link from '../../../components/LangLink';
import { Arrow } from '../../../components/Mark';
import { GuideCallout, GuideCards, GuideFacts, GuidePage, GuideTimeline, type Chapter, type GuideItem } from '../../../components/GuidePage';
import { T, type L } from '../../../components/T';
import { TicketFan } from '../../../components/TicketFan';
import { TicketHand } from '../../../components/TicketHand';
import { LINKS, SITE, STATUS } from '../../../lib/site';
import { pageMetadata } from '../../../lib/seo';

export const generateMetadata = pageMetadata({
  title: 'Tickets',
  description: 'Tickets for PyCon Cameroon 2027 in Douala, 26–28 August 2027: when sales open, what a ticket covers, financial aid, invitation letters and transfers.',
  path: '/tickets',
});

const TICKETS_SUBJECT = `Tell me when PyCon Cameroon ${SITE.year} tickets go on sale`;

const status: L =
  STATUS.tickets === 'on-sale'
    ? { en: 'On sale', fr: 'En vente' }
    : STATUS.tickets === 'sold-out'
      ? { en: 'Sold out', fr: 'Complet' }
      : { en: 'Not on sale yet', fr: 'Pas encore en vente' };

const COVERS: GuideItem[] = [
  { icon: 'mic', title: { en: 'Three days of talks', fr: 'Trois jours de conférences' }, text: { en: 'Keynotes, talks, workshops and the panel.', fr: 'Keynotes, conférences, ateliers et panel.' } },
  { icon: 'users', title: { en: 'UbuCon Cameroon', fr: 'UbuCon Cameroon' }, text: { en: 'The UbuCon Cameroon sessions, held with PyCon Cameroon.', fr: 'Les sessions UbuCon Cameroon, organisées avec PyCon Cameroon.' } },
  { icon: 'coffee', title: { en: 'Coffee and lunch', fr: 'Café et déjeuner' }, text: { en: 'The coffee breaks and lunch.', fr: 'Les pauses café et le déjeuner.' } },
  { icon: 'gift', title: { en: 'Conference swag', fr: 'Goodies' }, text: { en: 'The PyCon Cameroon goodies.', fr: 'Les goodies de PyCon Cameroon.' } },
];

const GRANT_COVERS: L = { en: 'A grant can cover', fr: 'Une bourse peut couvrir' };

const LETTER_STEPS: GuideItem[] = [
  { icon: 'ticket', title: { en: 'Get your ticket', fr: 'Prends ton billet' }, text: { en: 'The letter goes to registered attendees.', fr: 'La lettre est envoyée aux participants inscrits.' } },
  { icon: 'mail', title: { en: 'Ask us for the letter', fr: 'Demande-nous la lettre' }, text: { en: 'Write to us as soon as you have your ticket. We send an official invitation letter.', fr: 'Écris-nous dès que tu as ton billet. Nous t’envoyons une lettre d’invitation officielle.' } },
  { icon: 'passport', title: { en: 'Apply for your visa', fr: 'Demande ton visa' }, text: { en: 'Apply early: embassies can be slow.', fr: 'Fais ta demande tôt : les ambassades peuvent être lentes.' } },
];

const chapters: Chapter[] = [
  {
    id: 'status',
    icon: 'ticket',
    title: { en: 'When sales open', fr: 'Ouverture des ventes' },
    note: <>{SITE.year} · <T v={status} /></>,
    aside: <TicketHand />,
    body: (
      <>
        <p className="attend-chapter__lead">
          <T en="Tickets are not on sale yet." fr="Les billets ne sont pas encore en vente." />
        </p>
        <p>
          <T
            en="There are three rates: early bird, for the first buyers; normal rate; and on site, at the door. Prices, in CFA francs (XAF), and the link to buy are published on this page the day sales open. Write to us and we will tell you that day."
            fr="Il y a trois tarifs : early bird, pour les premiers acheteurs ; le tarif normal ; et sur place, à l’entrée. Les prix, en francs CFA (XAF), et le lien d’achat seront publiés sur cette page le jour de l’ouverture. Écris-nous et nous te préviendrons ce jour-là."
          />
        </p>
        <GuideFacts
          items={[
            { icon: 'calendar', label: { en: 'Dates', fr: 'Dates' }, value: SITE.dates ? <T v={SITE.dates.label} /> : <T en="To be announced" fr="À annoncer" /> },
            { icon: 'pin', label: { en: 'City', fr: 'Ville' }, value: SITE.city },
            { icon: 'building', label: { en: 'Venue', fr: 'Lieu' }, value: SITE.venue ? SITE.venue.name : <T en="To be announced" fr="À annoncer" /> },
            { icon: 'money', label: { en: 'Currency', fr: 'Monnaie' }, value: <T en="CFA franc · XAF" fr="Franc CFA · XAF" /> },
          ]}
        />
        <a className="btn btn--taxi attend-chapter__action" href={LINKS.mail(TICKETS_SUBJECT)}>
          <T en="Tell me when tickets open" fr="Préviens-moi à l’ouverture" /> <Arrow />
        </a>
      </>
    ),
  },
  {
    id: 'included',
    icon: 'gift',
    title: { en: 'What a ticket covers', fr: 'Ce que comprend un billet' },
    note: <T en="Confirmed when sales open" fr="Confirmé à l’ouverture" />,
    body: (
      <>
        <p><T en="One ticket gives you the whole conference:" fr="Un billet te donne accès à toute la conférence :" /></p>
        <GuideCards items={COVERS} />
        <GuideCallout icon="laptop" tone="sun">
          <p>
            <T
              en="Bring a laptop if you plan to join the workshops. Each session is labelled EN, FR or EN / FR."
              fr="Apporte un ordinateur portable si tu comptes suivre les ateliers. Chaque session est indiquée EN, FR ou EN / FR."
            />
          </p>
        </GuideCallout>
      </>
    ),
  },
  {
    id: 'aid',
    icon: 'heart',
    title: { en: 'If the price is a barrier', fr: 'Si le prix est un frein' },
    note: <T en="Financial aid and grants" fr="Aide financière et bourses" />,
    body: (
      <>
        <p className="attend-chapter__lead">
          <T en="Money should not be the reason you miss PyCon Cameroon." fr="L’argent ne devrait pas être la raison pour laquelle tu manques PyCon Cameroon." />
        </p>
        <p>
          <T
            en="Grants can cover a ticket, and for people coming from another region of Cameroon, help with transport and a place to stay. The call opens with ticket sales."
            fr="Les bourses peuvent couvrir un billet et, pour les personnes venant d’une autre région du Cameroun, aider pour le transport et l’hébergement. L’appel ouvre avec la billetterie."
          />
        </p>
        <GuideFacts
          items={[
            { icon: 'ticket', label: GRANT_COVERS, value: <T en="Your ticket" fr="Ton billet" /> },
            { icon: 'bus', label: GRANT_COVERS, value: <T en="Your transport" fr="Ton transport" /> },
            { icon: 'bed', label: GRANT_COVERS, value: <T en="A place to stay" fr="Un logement" /> },
          ]}
        />
        <Link className="attend-text-link" href="/financial-aid">
          <T en="Read about financial aid and grants" fr="Lire la page aide financière et bourses" /> <Arrow />
        </Link>
      </>
    ),
  },
  {
    id: 'letters',
    icon: 'passport',
    title: { en: 'Invitation letters', fr: 'Lettres d’invitation' },
    note: <T en="For visas" fr="Pour les visas" />,
    body: (
      <>
        <p>
          <T en="If you need a visa to come to Cameroon:" fr="Si tu as besoin d’un visa pour venir au Cameroun :" />
        </p>
        <GuideTimeline steps={LETTER_STEPS} />
        <div className="guide-actions">
          <Link className="attend-text-link" href="/attend#visas">
            <T en="Visa guidance" fr="Conseils pour le visa" /> <Arrow />
          </Link>
          <a className="attend-text-link" href={LINKS.mail(`Invitation letter, PyCon Cameroon ${SITE.year}`)}>
            <T en="Request an invitation letter" fr="Demander une lettre d’invitation" /> <Arrow />
          </a>
        </div>
      </>
    ),
  },
  {
    id: 'transfers',
    icon: 'swap',
    title: { en: 'Transfers and refunds', fr: 'Transferts et remboursements' },
    note: <T en="Published with sales" fr="Publiés avec la vente" />,
    body: (
      <>
        <GuideCallout icon="clock">
          <p>
            <T
              en={`The ${SITE.year} rules for passing your ticket to someone else, and for refunds, are published here when sales open.`}
              fr={`Les règles ${SITE.year} pour céder ton billet à quelqu’un d’autre, et pour les remboursements, seront publiées ici à l’ouverture des ventes.`}
            />
          </p>
        </GuideCallout>
        <GuideCallout icon="shield" tone="sun">
          <p>
            <T en="The code of conduct applies to everyone who attends." fr="Le code de conduite s’applique à toutes les personnes présentes." />
          </p>
          <Link className="attend-text-link" href="/code-of-conduct">
            <T en="Read the code of conduct" fr="Lire le code de conduite" /> <Arrow />
          </Link>
        </GuideCallout>
        <p className="attend-contact">
          <T en="A question about tickets?" fr="Une question sur les billets ?" /> <a href={LINKS.mail(`Tickets, PyCon Cameroon ${SITE.year}`)}>{SITE.email}</a>
        </p>
      </>
    ),
  },
];

export default function TicketsPage() {
  return (
    <GuidePage
      name="tickets"
      title={{ en: 'Tickets', fr: 'Billets' }}
      highlight={{ en: `${SITE.year}.`, fr: `${SITE.year}.` }}
      lede={{
        en: `PyCon Cameroon ${SITE.year} takes place in Douala, 26–28 August. Tickets are not on sale yet: prices and the link to buy are published here first.`,
        fr: `PyCon Cameroon ${SITE.year} a lieu à Douala du 26 au 28 août. Les billets ne sont pas encore en vente : les prix et le lien d’achat seront publiés ici en premier.`,
      }}
      action={{ href: LINKS.mail(TICKETS_SUBJECT), label: { en: 'Tell me when tickets open', fr: 'Préviens-moi à l’ouverture' } }}
      visual={
        <TicketFan
          caption={{
            en: `Early bird, normal rate, on site: the three rates for ${SITE.year}.`,
            fr: `Early bird, tarif normal, sur place : les trois tarifs ${SITE.year}.`,
          }}
        />
      }
      chapters={chapters}
    />
  );
}

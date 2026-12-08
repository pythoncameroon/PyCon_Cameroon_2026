import Link from 'next/link';
import { Arrow } from '../../components/Mark';
import { GuideList, GuidePage, type Chapter } from '../../components/GuidePage';
import { T, type L } from '../../components/T';
import { LINKS, SITE, STATUS } from '../../lib/site';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Financial aid and grants',
  description: 'Financial aid and grants for PyCon Cameroon 2027 in Douala: what a grant can cover, who can apply, how to apply and how we decide.',
  path: '/financial-aid',
});

const AID_SUBJECT = `Tell me when the PyCon Cameroon ${SITE.year} call for grants opens`;

const status: L =
  STATUS.financialAid === 'open'
    ? { en: 'Applications open', fr: 'Candidatures ouvertes' }
    : STATUS.financialAid === 'closed'
      ? { en: 'Applications closed', fr: 'Candidatures fermées' }
      : { en: 'Not open yet', fr: 'Pas encore ouvert' };

const COVERS: { term: L; text: L }[] = [
  {
    term: { en: 'Ticket', fr: 'Billet' },
    text: {
      en: 'A free ticket for all three days: talks, workshops and the UbuCon Cameroon sessions.',
      fr: 'Un billet gratuit pour les trois jours : conférences, ateliers et sessions UbuCon Cameroon.',
    },
  },
  {
    term: { en: 'Transport', fr: 'Transport' },
    text: {
      en: 'Help with the journey to Douala if you come from another region of Cameroon.',
      fr: 'Une aide pour le trajet jusqu’à Douala si tu viens d’une autre région du Cameroun.',
    },
  },
  {
    term: { en: 'Accommodation', fr: 'Hébergement' },
    text: {
      en: 'A place to stay for the days of the conference, if you come from outside Douala.',
      fr: 'Un logement pour les jours de la conférence, si tu viens de l’extérieur de Douala.',
    },
  },
];

const WHO: L[] = [
  { en: 'People who live in Cameroon.', fr: 'Les personnes qui vivent au Cameroun.' },
  { en: 'Students come first.', fr: 'Les étudiants passent en priorité.' },
  {
    en: 'Community organisers and open source contributors who could not attend otherwise are also considered.',
    fr: 'Les organisateurs de communautés et les contributeurs open source qui ne pourraient pas venir autrement sont aussi pris en compte.',
  },
];

const STEPS: L[] = [
  { en: 'Fill in the application form on this page once the call is open.', fr: 'Remplis le formulaire de candidature sur cette page dès que l’appel est ouvert.' },
  { en: 'Tell us your situation, which support you need and what attending would change for you.', fr: 'Explique ta situation, le soutien dont tu as besoin et ce que ta venue changerait pour toi.' },
  { en: 'Add a link to your work if you have one: GitHub, LinkedIn or a portfolio. It is optional.', fr: 'Ajoute un lien vers ton travail si tu en as un : GitHub, LinkedIn ou un portfolio. C’est facultatif.' },
  { en: 'Wait for our answer by email, and check your spam folder.', fr: 'Attends notre réponse par e-mail, et surveille tes spams.' },
];

const chapters: Chapter[] = [
  {
    id: 'status',
    title: { en: 'Call for grants', fr: 'Appel à bourses' },
    note: <>{SITE.year} · <T v={status} /></>,
    body: (
      <>
        <p className="attend-chapter__lead">
          <T en="The 2027 call for grants is not open yet." fr="L’appel à bourses 2027 n’est pas encore ouvert." />
        </p>
        <p>
          <T
            en="It opens with ticket sales. The deadline, the number of grants and the final rules depend on the budget raised with our sponsors, and are published here with the call."
            fr="Il ouvrira avec la billetterie. La date limite, le nombre de bourses et les règles définitives dépendent du budget réuni avec nos sponsors, et seront publiés ici avec l’appel."
          />
        </p>
        <a className="btn btn--taxi attend-chapter__action" href={LINKS.mail(AID_SUBJECT)}>
          <T en="Tell me when the call opens" fr="Préviens-moi à l’ouverture" /> <Arrow />
        </a>
      </>
    ),
  },
  {
    id: 'covers',
    title: { en: 'What a grant can cover', fr: 'Ce qu’une bourse peut couvrir' },
    note: <T en="One or more" fr="Un ou plusieurs" />,
    body: (
      <>
        <p><T en="Ask for the support you need:" fr="Demande le soutien dont tu as besoin :" /></p>
        <dl className="guide-covers">
          {COVERS.map((item) => (
            <div key={item.term.en}>
              <dt><T v={item.term} /></dt>
              <dd><T v={item.text} /></dd>
            </div>
          ))}
        </dl>
        <p>
          <T en="If you live in Douala, only the ticket applies." fr="Si tu vis à Douala, seul le billet s’applique." />
        </p>
      </>
    ),
  },
  {
    id: 'who',
    title: { en: 'Who can apply', fr: 'Qui peut candidater' },
    note: <T en="Grants are limited" fr="Bourses limitées" />,
    body: <GuideList items={WHO} />,
  },
  {
    id: 'apply',
    title: { en: 'How to apply', fr: 'Comment candidater' },
    note: <T en="When the call opens" fr="À l’ouverture de l’appel" />,
    body: <GuideList items={STEPS} ordered />,
  },
  {
    id: 'decide',
    title: { en: 'How we decide', fr: 'Comment nous décidons' },
    note: <T en="Every application is read" fr="Chaque dossier est lu" />,
    body: (
      <>
        <p>
          <T
            en="The organising team reads each application one by one. Grants are limited, so honest and specific answers help us most. Everyone who applies gets an answer by email."
            fr="L’équipe d’organisation lit chaque candidature une par une. Les bourses sont limitées : des réponses honnêtes et précises nous aident le plus. Chaque personne qui candidate reçoit une réponse par e-mail."
          />
        </p>
        <p>
          <T
            en="Grants are funded by our sponsors. If your organisation wants to help more people attend, tell us."
            fr="Les bourses sont financées par nos sponsors. Si ton organisation veut aider davantage de personnes à venir, dis-le-nous."
          />
        </p>
        <div className="guide-actions">
          <Link className="attend-text-link" href="/sponsors">
            <T en="Sponsor PyCon Cameroon 2027" fr="Sponsoriser PyCon Cameroon 2027" /> <Arrow />
          </Link>
          <Link className="attend-text-link" href="/tickets">
            <T en="Tickets" fr="Billets" /> <Arrow />
          </Link>
        </div>
        <p className="attend-contact">
          <T en="A question about grants?" fr="Une question sur les bourses ?" /> <a href={LINKS.mail(`Financial aid, PyCon Cameroon ${SITE.year}`)}>{SITE.email}</a>
        </p>
      </>
    ),
  },
];

export default function FinancialAidPage() {
  return (
    <GuidePage
      name="aid"
      title={{ en: 'Financial aid', fr: 'Aide financière' }}
      highlight={{ en: 'and grants.', fr: 'et bourses.' }}
      lede={{
        en: 'Cost should not keep you away from PyCon Cameroon and UbuCon Cameroon. Grants help people living in Cameroon with a ticket, transport or a place to stay.',
        fr: 'Le coût ne devrait pas t’empêcher de venir à PyCon Cameroon et UbuCon Cameroon. Les bourses aident les personnes qui vivent au Cameroun pour le billet, le transport ou l’hébergement.',
      }}
      action={{ href: LINKS.mail(AID_SUBJECT), label: { en: 'Tell me when the call opens', fr: 'Préviens-moi à l’ouverture' } }}
      photo={{
        src: '/2026/day1-08.webp',
        alt: 'Two young attendees with conference badges taking handwritten notes during a talk at PyCon Cameroon 2026',
        caption: { en: 'Taking notes, day 1 · Yaoundé 2026', fr: 'Prise de notes, jour 1 · Yaoundé 2026' },
        position: 'center 40%',
      }}
      chapters={chapters}
    />
  );
}

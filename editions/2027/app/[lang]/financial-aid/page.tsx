import Link from '../../../components/LangLink';
import { Arrow } from '../../../components/Mark';
import { GuideCallout, GuideCards, GuideFacts, GuidePage, GuideTimeline, type Chapter, type GuideItem } from '../../../components/GuidePage';
import { T, type L } from '../../../components/T';
import { LINKS, SITE, STATUS } from '../../../lib/site';
import { pageMetadata } from '../../../lib/seo';

export const generateMetadata = pageMetadata({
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

const COVERS: GuideItem[] = [
  {
    icon: 'ticket',
    title: { en: 'Ticket', fr: 'Billet' },
    text: {
      en: 'A free ticket for all three days: talks, workshops and the UbuCon Cameroon sessions.',
      fr: 'Un billet gratuit pour les trois jours : conférences, ateliers et sessions UbuCon Cameroon.',
    },
  },
  {
    icon: 'bus',
    title: { en: 'Transport', fr: 'Transport' },
    text: {
      en: 'Help with the journey to Douala if you come from another region of Cameroon.',
      fr: 'Une aide pour le trajet jusqu’à Douala si tu viens d’une autre région du Cameroun.',
    },
  },
  {
    icon: 'bed',
    title: { en: 'Accommodation', fr: 'Hébergement' },
    text: {
      en: 'A place to stay for the days of the conference, if you come from outside Douala.',
      fr: 'Un logement pour les jours de la conférence, si tu viens de l’extérieur de Douala.',
    },
  },
];

const WHO: GuideItem[] = [
  { icon: 'pin', title: { en: 'Living in Cameroon', fr: 'Vivre au Cameroun' }, text: { en: 'Grants are for people who live in Cameroon.', fr: 'Les bourses sont destinées aux personnes qui vivent au Cameroun.' } },
  { icon: 'student', title: { en: 'Students first', fr: 'Étudiants d’abord' }, text: { en: 'Students come first.', fr: 'Les étudiants passent en priorité.' } },
  {
    icon: 'code',
    title: { en: 'Organisers and contributors', fr: 'Organisateurs et contributeurs' },
    text: {
      en: 'Community organisers and open source contributors who could not attend otherwise are also considered.',
      fr: 'Les organisateurs de communautés et les contributeurs open source qui ne pourraient pas venir autrement sont aussi pris en compte.',
    },
  },
];

const STEPS: GuideItem[] = [
  { icon: 'form', title: { en: 'Fill in the form', fr: 'Remplis le formulaire' }, text: { en: 'The application form is on this page once the call is open.', fr: 'Le formulaire de candidature sera sur cette page dès que l’appel est ouvert.' } },
  { icon: 'chat', title: { en: 'Tell us your situation', fr: 'Explique ta situation' }, text: { en: 'Which support you need and what attending would change for you.', fr: 'Le soutien dont tu as besoin et ce que ta venue changerait pour toi.' } },
  { icon: 'link', title: { en: 'Share your work, if you like', fr: 'Partage ton travail, si tu veux' }, text: { en: 'A link to GitHub, LinkedIn or a portfolio. It is optional.', fr: 'Un lien vers GitHub, LinkedIn ou un portfolio. C’est facultatif.' } },
  { icon: 'mail', title: { en: 'Wait for our email', fr: 'Attends notre e-mail' }, text: { en: 'Everyone gets an answer by email. Check your spam folder.', fr: 'Chaque personne reçoit une réponse par e-mail. Surveille tes spams.' } },
];

const chapters: Chapter[] = [
  {
    id: 'status',
    icon: 'heart',
    title: { en: 'Call for grants', fr: 'Appel à bourses' },
    note: <>{SITE.year} · <T v={status} /></>,
    body: (
      <>
        <p className="attend-chapter__lead">
          <T en="The 2027 call for grants is not open yet." fr="L’appel à bourses 2027 n’est pas encore ouvert." />
        </p>
        <GuideCallout icon="clock">
          <p>
            <T
              en="It opens with ticket sales. The deadline, the number of grants and the final rules depend on the budget raised with our sponsors, and are published here with the call."
              fr="Il ouvrira avec la billetterie. La date limite, le nombre de bourses et les règles définitives dépendent du budget réuni avec nos sponsors, et seront publiés ici avec l’appel."
            />
          </p>
        </GuideCallout>
        <a className="btn btn--taxi attend-chapter__action" href={LINKS.mail(AID_SUBJECT)}>
          <T en="Tell me when the call opens" fr="Préviens-moi à l’ouverture" /> <Arrow />
        </a>
      </>
    ),
  },
  {
    id: 'covers',
    icon: 'gift',
    title: { en: 'What a grant can cover', fr: 'Ce qu’une bourse peut couvrir' },
    note: <T en="One or more" fr="Un ou plusieurs" />,
    body: (
      <>
        <p><T en="Ask for the support you need:" fr="Demande le soutien dont tu as besoin :" /></p>
        <GuideCards items={COVERS} />
        <GuideCallout icon="pin" tone="sun">
          <p><T en="If you live in Douala, only the ticket applies." fr="Si tu vis à Douala, seul le billet s’applique." /></p>
        </GuideCallout>
      </>
    ),
  },
  {
    id: 'who',
    icon: 'users',
    title: { en: 'Who can apply', fr: 'Qui peut candidater' },
    note: <T en="Grants are limited" fr="Bourses limitées" />,
    body: <GuideCards items={WHO} />,
  },
  {
    id: 'apply',
    icon: 'form',
    title: { en: 'How to apply', fr: 'Comment candidater' },
    note: <T en="When the call opens" fr="À l’ouverture de l’appel" />,
    body: <GuideTimeline steps={STEPS} />,
  },
  {
    id: 'decide',
    icon: 'eye',
    title: { en: 'How we decide', fr: 'Comment nous décidons' },
    note: <T en="Every application is read" fr="Chaque dossier est lu" />,
    body: (
      <>
        <GuideFacts
          items={[
            { icon: 'eye', label: { en: 'Who reads', fr: 'Qui lit' }, value: <T en="The organising team, one by one" fr="L’équipe d’organisation, une par une" /> },
            { icon: 'chat', label: { en: 'What helps', fr: 'Ce qui aide' }, value: <T en="Honest, specific answers" fr="Des réponses honnêtes et précises" /> },
            { icon: 'mail', label: { en: 'The answer', fr: 'La réponse' }, value: <T en="By email, for everyone" fr="Par e-mail, pour tout le monde" /> },
          ]}
        />
        <GuideCallout icon="building" tone="sun">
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
        </GuideCallout>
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
      chapters={chapters}
    />
  );
}

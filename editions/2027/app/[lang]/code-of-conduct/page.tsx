import { GuideCallout, GuideCards, GuideChecks, GuidePage, GuideTimeline, type Chapter, type GuideItem } from '../../../components/GuidePage';
import { T, type L } from '../../../components/T';
import { LINKS, SITE } from '../../../lib/site';
import { pageMetadata } from '../../../lib/seo';

export const generateMetadata = pageMetadata({
  title: 'Code of conduct',
  description: 'The code of conduct of PyCon Cameroon and UbuCon Cameroon: what we expect, what is not acceptable, and how to report an incident.',
  path: '/code-of-conduct',
});

/* Adapted from the PyCon Cameroon 2026 code of conduct; the English and French versions now say the same thing. */

const REPORT_SUBJECT = 'PyCon Cameroon code of conduct report';

const EXPECTED: GuideItem[] = [
  { icon: 'heart', text: { en: 'Be considerate, respectful and collaborative.', fr: 'Faire preuve de considération, de respect et d’esprit de collaboration.' } },
  { icon: 'chat', text: { en: 'Use welcoming and inclusive language, in English or in French.', fr: 'Utiliser un langage accueillant et inclusif, en anglais comme en français.' } },
  { icon: 'users', text: { en: 'Respect different points of view and experiences, and accept constructive criticism gracefully.', fr: 'Respecter les points de vue et les expériences de chacun, et accepter les critiques constructives avec bienveillance.' } },
  { icon: 'eye', text: { en: 'Be mindful of your surroundings and of the people around you.', fr: 'Être attentif à ton environnement et aux personnes autour de toi.' } },
  { icon: 'megaphone', text: { en: 'Alert an organiser if you notice a dangerous situation, someone in distress or a breach of this code.', fr: 'Prévenir un membre de l’organisation si tu remarques une situation dangereuse, une personne en difficulté ou une violation de ce code.' } },
  { icon: 'sparkle', text: { en: 'Take part in an authentic and active way. That is how PyCon Cameroon becomes yours.', fr: 'Participer de façon authentique et active. C’est ainsi que PyCon Cameroon devient la tienne.' } },
];

const UNACCEPTABLE: L[] = [
  { en: 'Violence, threats of violence or violent language directed at another person.', fr: 'La violence, les menaces de violence ou le langage violent envers une autre personne.' },
  { en: 'Intimidating, harassing, abusive, discriminatory, derogatory or demeaning conduct.', fr: 'Tout comportement intimidant, harcelant, abusif, discriminatoire, méprisant ou dégradant.' },
  { en: 'Offensive comments or jokes about gender, gender identity, sexual orientation, race, ethnicity, religion, disability or appearance.', fr: 'Les commentaires ou blagues offensants sur le genre, l’identité de genre, l’orientation sexuelle, l’origine, l’ethnie, la religion, le handicap ou l’apparence.' },
  { en: 'Sexual language or imagery in talks, slides, workshops, social events or online.', fr: 'Le langage ou les images à caractère sexuel dans les présentations, les diapositives, les ateliers, les événements sociaux ou en ligne.' },
  { en: 'Unwelcome sexual attention, and physical contact without consent.', fr: 'L’attention sexuelle non désirée, et tout contact physique sans consentement.' },
  { en: 'Deliberate intimidation, stalking or following, online or in person.', fr: 'L’intimidation délibérée, la traque ou le fait de suivre quelqu’un, en ligne ou en personne.' },
  { en: 'Photographing or recording someone who has asked you not to.', fr: 'Photographier ou filmer une personne qui t’a demandé de ne pas le faire.' },
  { en: 'Publishing, or threatening to publish, other people’s personal information.', fr: 'Publier, ou menacer de publier, les informations personnelles d’autrui.' },
  { en: 'Sustained disruption of talks or other events.', fr: 'La perturbation répétée des présentations ou d’autres activités.' },
  { en: 'Encouraging any of the behaviour above.', fr: 'Encourager l’un des comportements ci-dessus.' },
];

const WHERE: GuideItem[] = [
  { icon: 'users', title: { en: 'Everyone', fr: 'Tout le monde' }, text: { en: 'Attendees, speakers, sponsors and exhibitors, volunteers, organisers and venue staff.', fr: 'Participants, intervenants, sponsors et exposants, bénévoles, organisateurs et personnel du lieu.' } },
  { icon: 'building', title: { en: 'In person', fr: 'Sur place' }, text: { en: 'PyCon Cameroon and UbuCon Cameroon, the venue and the social events.', fr: 'PyCon Cameroon et UbuCon Cameroon, le lieu et les événements sociaux.' } },
  { icon: 'globe', title: { en: 'Online', fr: 'En ligne' }, text: { en: 'Our online channels, such as WhatsApp, Discord and social media.', fr: 'Nos canaux en ligne, comme WhatsApp, Discord et les réseaux sociaux.' } },
];

const CONSEQUENCES: GuideItem[] = [
  { icon: 'hand', title: { en: 'Stop at once', fr: 'Arrêter tout de suite' }, text: { en: 'Anyone asked to stop unacceptable behaviour is expected to stop immediately.', fr: 'Toute personne à qui l’on demande de cesser un comportement inacceptable doit s’arrêter immédiatement.' } },
  { icon: 'scale', title: { en: 'Any fitting action', fr: 'Toute mesure appropriée' }, text: { en: 'From a warning to removal from the event without a refund.', fr: 'De l’avertissement à l’exclusion de l’événement sans remboursement.' } },
  { icon: 'shield', title: { en: 'Security or authorities', fr: 'Sécurité ou autorités' }, text: { en: 'The organisers may involve the venue’s security or the local authorities.', fr: 'Les organisateurs peuvent faire appel à la sécurité du lieu ou aux autorités locales.' } },
];

const REPORT_WAYS: GuideItem[] = [
  { icon: 'users', title: { en: 'At the conference', fr: 'Pendant la conférence' }, text: { en: 'Tell any member of the organising team. They wear organiser badges.', fr: 'Préviens n’importe quel membre de l’équipe d’organisation. Ils portent un badge d’organisateur.' } },
  { icon: 'mail', title: { en: 'At any time', fr: 'À tout moment' }, text: { en: `Write to ${SITE.email}. Say what happened, when and where, who was involved and who saw it, as far as you know.`, fr: `Écris à ${SITE.email}. Dis ce qui s’est passé, quand et où, qui était impliqué et qui l’a vu, dans la mesure de ce que tu sais.` } },
];

const chapters: Chapter[] = [
  {
    id: 'commitment',
    icon: 'shield',
    title: { en: 'Our commitment', fr: 'Notre engagement' },
    note: <T en="For everyone" fr="Pour tout le monde" />,
    body: (
      <>
        <p className="attend-chapter__lead">
          <T en="PyCon Cameroon is a harassment-free event for everyone." fr="PyCon Cameroon est un événement sans harcèlement, pour tout le monde." />
        </p>
        <p>
          <T
            en="That holds whatever your gender, gender identity and expression, age, sexual orientation, disability, physical appearance, body size, race, ethnicity, nationality, religion or lack of one, level of experience or choice of technology."
            fr="Cela vaut quels que soient ton genre, ton identité et ton expression de genre, ton âge, ton orientation sexuelle, ton handicap, ton apparence physique, ta corpulence, ton origine, ton ethnie, ta nationalité, ta religion ou ton absence de religion, ton niveau d’expérience ou tes choix technologiques."
          />
        </p>
        <p><T en="This code applies to:" fr="Ce code s’applique à :" /></p>
        <GuideCards items={WHERE} />
      </>
    ),
  },
  {
    id: 'expected',
    icon: 'check',
    title: { en: 'Expected behaviour', fr: 'Comportements attendus' },
    note: <T en="What we ask" fr="Ce que nous demandons" />,
    body: <GuideCards items={EXPECTED} />,
  },
  {
    id: 'unacceptable',
    icon: 'cross',
    title: { en: 'Unacceptable behaviour', fr: 'Comportements inacceptables' },
    note: <T en="Including, but not limited to" fr="Notamment, et sans s’y limiter" />,
    body: (
      <>
        <GuideChecks items={UNACCEPTABLE} tone="dont" />
        <GuideCallout icon="building" tone="warn">
          <p>
            <T
              en="Sponsors are held to the same rules: no sexualised materials, activities or content, at their stands or anywhere else."
              fr="Les sponsors sont soumis aux mêmes règles : aucun support, aucune activité ni aucun contenu à caractère sexuel, sur leur stand comme ailleurs."
            />
          </p>
        </GuideCallout>
      </>
    ),
  },
  {
    id: 'consequences',
    icon: 'scale',
    title: { en: 'Consequences', fr: 'Conséquences' },
    note: <T en="Whoever it is" fr="Qui que ce soit" />,
    body: <GuideTimeline steps={CONSEQUENCES} />,
  },
  {
    id: 'report',
    icon: 'flag',
    title: { en: 'Report an incident', fr: 'Signaler un incident' },
    note: <T en="In confidence" fr="En toute confidentialité" />,
    body: (
      <>
        <p className="attend-chapter__lead">
          <T en="If something happens, tell us as soon as you can." fr="S’il se passe quelque chose, dis-le-nous dès que possible." />
        </p>
        <GuideCards items={REPORT_WAYS} />
        <GuideCallout icon="heart" tone="sun">
          <p>
            <T en="You can report something that happened to you or to someone else." fr="Tu peux signaler ce qui t’est arrivé ou ce qui est arrivé à quelqu’un d’autre." />
          </p>
        </GuideCallout>
        <GuideCallout icon="lock">
          <p>
            <T
              en="Reports are handled with care and in confidence. The team can help you contact venue security or the police, walk with you, or do whatever else helps you feel safe for the rest of the conference."
              fr="Les signalements sont traités avec soin et en toute confidentialité. L’équipe peut t’aider à contacter la sécurité du lieu ou la police, t’accompagner, ou faire tout ce qui t’aide à te sentir en sécurité pour le reste de la conférence."
            />
          </p>
        </GuideCallout>
        <a className="btn btn--taxi attend-chapter__action" href={LINKS.mail(REPORT_SUBJECT)}>
          <T en="Write to the organisers" fr="Écrire aux organisateurs" />
        </a>
        <p className="attend-contact">
          <T en="A question about this code?" fr="Une question sur ce code ?" /> <a href={LINKS.mail('PyCon Cameroon code of conduct')}>{SITE.email}</a>
        </p>
      </>
    ),
  },
];

export default function CodeOfConductPage() {
  return (
    <GuidePage
      name="coc"
      title={{ en: 'Code of', fr: 'Code de' }}
      highlight={{ en: 'conduct.', fr: 'conduite.' }}
      lede={{
        en: 'How we take care of one another at PyCon Cameroon and UbuCon Cameroon: what we expect, what is not acceptable, and how to tell us when something goes wrong.',
        fr: 'Comment nous prenons soin les uns des autres à PyCon Cameroon et UbuCon Cameroon : ce que nous attendons, ce qui n’est pas acceptable, et comment nous prévenir quand quelque chose ne va pas.',
      }}
      action={{ href: '#report', label: { en: 'How to report an incident', fr: 'Comment signaler un incident' } }}
      chapters={chapters}
    />
  );
}

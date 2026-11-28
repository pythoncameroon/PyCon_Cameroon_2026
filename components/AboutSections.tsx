import Image from 'next/image';
import { FORMATS_2026, PARTNERS_2026, PHOTOS, STATS_2026, TEAM } from '../content/edition2026';
import { LINKS, SITE, SOCIAL } from '../lib/site';
import { Out } from './Weave';
import styles from './AboutSections.module.css';
import { T, type L } from './T';

const WHATSAPP = SOCIAL.find((item) => item.short === 'WhatsApp')?.href ?? '#';
const DISCORD = SOCIAL.find((item) => item.short === 'Discord')?.href ?? '#';

const VALUES: { title: L; body: L }[] = [
  {
    title: { en: 'A welcoming community', fr: 'Une communauté accueillante' },
    body: {
      en: 'Diversity and inclusion make our community stronger. Everyone belongs here, whatever their background, experience or identity.',
      fr: 'La diversité et l’inclusion rendent notre communauté plus forte. Ici, tout le monde a sa place, quels que soient son parcours, son expérience ou son identité.',
    },
  },
  {
    title: { en: 'Ideas worth sharing', fr: 'Des idées à partager' },
    body: {
      en: 'From a first tutorial to an advanced deep dive, our talks make room for local and international voices at every level.',
      fr: 'Du premier tutoriel à l’exploration la plus pointue, nos conférences font de la place aux voix locales et internationales, à tous les niveaux.',
    },
  },
  {
    title: { en: 'Learn by doing', fr: 'Apprendre en faisant' },
    body: {
      en: 'Hands-on workshops turn new ideas into practical skills people can use in their projects and careers.',
      fr: 'Des ateliers pratiques transforment les idées nouvelles en compétences concrètes, que chacun peut utiliser dans ses projets et sa carrière.',
    },
  },
  {
    title: { en: 'Open to everyone', fr: 'Ouvert à tous' },
    body: {
      en: 'We work to make the conference accessible and welcoming. There is no gatekeeping, just room to learn and take part.',
      fr: 'Nous travaillons à rendre la conférence accessible et accueillante. Pas de barrière à l’entrée, juste de la place pour apprendre et participer.',
    },
  },
  {
    title: { en: 'Make new things', fr: 'Créer du neuf' },
    body: {
      en: 'PyCon is a place to explore creative problem-solving, test ideas and imagine what Python can make possible.',
      fr: 'PyCon est un lieu pour explorer la résolution créative de problèmes, tester des idées et imaginer ce que Python peut rendre possible.',
    },
  },
  {
    title: { en: 'Grow together', fr: 'Grandir ensemble' },
    body: {
      en: 'Whether you are learning or mentoring, shared knowledge helps build a stronger future for everyone in the room.',
      fr: 'Que tu apprennes ou que tu mentores, le partage des connaissances aide à bâtir un avenir plus solide pour toutes les personnes présentes.',
    },
  },
];

const COMMUNITY_FACTS = [
  { value: STATS_2026[0].value, label: STATS_2026[0].label },
  { value: STATS_2026[1].value, label: STATS_2026[1].label },
  { value: STATS_2026[2].value, label: STATS_2026[2].label },
  { value: STATS_2026[3].value, label: { en: 'speaker countries', fr: 'pays d’intervenants' } as L },
];

const TOP_FORMATS = FORMATS_2026.slice(0, 3);

const PARTNER_LOGOS: Record<string, string> = {
  'Django Cameroon': '/partners/django-cameroon.webp',
  'Angular Cameroon': '/partners/angular-cameroon.webp',
  'AWS User Group Douala': '/partners/aws-user-group-douala.webp',
  'GDG Yaoundé': '/partners/gdg-yaounde.webp',
  'Microsoft User Group Cameroon': '/partners/microsoft-user-group-cameroon.webp',
  Onyani: '/partners/onyani.webp',
  Reckot: '/partners/reckot.webp',
};

const COMMUNITY_PARTNERS = [
  { name: 'UbuCon Cameroon', href: '#ubucon-note', logo: '/partners/ubucon-cameroon.webp' },
  ...PARTNERS_2026.map((partner) => ({
    name: partner.name,
    href: partner.url,
    logo: PARTNER_LOGOS[partner.name],
  })),
];

export default function AboutSections() {
  return (
    <div className={styles.page}>
      <section className={`${styles.community} f-paper`} aria-labelledby="ug-title">
        <div className="wrap">
          <header className={styles.communityHeading} data-reveal>
            <h2 className={styles.sectionTitle} id="ug-title">
              <span>Python Cameroon</span>
              <strong data-l="en" lang="en">User group.</strong>
              <strong data-l="fr" lang="fr">Groupe d’utilisateurs.</strong>
            </h2>
            <p className={styles.communityLead}>
              <T
                en="A community that keeps learning, building and making room for more people to take part."
                fr="Une communauté qui ne cesse d’apprendre, de construire et de faire de la place pour que plus de monde y prenne part."
              />
            </p>
          </header>

          <div className={styles.communityStory}>
            <figure className={styles.communityPhoto} data-reveal>
              <div className={styles.photoFrame}>
                <Image
                  src={PHOTOS.attendees.src}
                  alt={PHOTOS.attendees.alt}
                  fill
                  sizes="(min-width: 960px) 48vw, 92vw"
                />
              </div>
              <figcaption>
                {typeof PHOTOS.attendees.caption === 'object' ? (
                  <>
                    <span data-l="en" lang="en">{PHOTOS.attendees.caption.en}</span>
                    <span data-l="fr" lang="fr">{PHOTOS.attendees.caption.fr}</span>
                  </>
                ) : (
                  <span>{PHOTOS.attendees.caption}</span>
                )}
                <span><T en="01 / together" fr="01 / ensemble" /></span>
              </figcaption>
            </figure>

            <div className={styles.communityCopy} data-reveal>
              <p>
                <T
                  en="The Python Cameroon user group brings together developers, data scientists, students, teachers and tech enthusiasts who want to learn and build with Python — fostering innovation and promoting the adoption of Python across the country."
                  fr="Le groupe d’utilisateurs Python Cameroon rassemble développeurs, data scientists, étudiants, enseignants et passionnés de tech qui veulent apprendre et construire avec Python — pour stimuler l’innovation et favoriser l’adoption de Python dans tout le pays."
                />
              </p>
              <p>
                <T
                  en="Between conferences, the community meets regularly: speaker sessions, coding workshops, hackathons and mentoring, covering web development with Django and Flask, data and machine learning, automation, DevOps and much more."
                  fr="Entre deux conférences, la communauté se retrouve régulièrement : sessions avec des intervenants, ateliers de code, hackathons et mentorat, autour du développement web avec Django et Flask, de la data et du machine learning, de l’automatisation, du DevOps et bien plus encore."
                />
              </p>
              <p>
                <T
                  en="The annual conference brings that work into one room, with people from across Cameroon and the continent."
                  fr="La conférence annuelle réunit tout ce travail dans une même salle, avec des gens venus de tout le Cameroun et du continent."
                />
              </p>

              <div className={styles.communityActions}>
                <a className="wv-btn wv-btn--sun" href={WHATSAPP} target="_blank" rel="noreferrer">
                  <T en="Join the community" fr="Rejoins la communauté" /> <Out />
                </a>
                <a className={styles.textLink} href={DISCORD} target="_blank" rel="noreferrer">
                  <T en="Find us on Discord" fr="Retrouve-nous sur Discord" /> <Out />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.factsBand}>
            <p className={styles.factsTitle}>
              <T en="One recent gathering, many ways to take part." fr="Un rassemblement récent, de nombreuses façons d’y prendre part." />
            </p>
            <dl aria-label="PyCon Cameroon 2026 at a glance">
              {COMMUNITY_FACTS.map((fact) => (
                <div className={styles.fact} key={typeof fact.label === 'string' ? fact.label : fact.label.en}>
                  <dt>{fact.value}</dt>
                  <dd><T v={fact.label} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="mission" className={`${styles.mission} f-night`} aria-labelledby="mission-title">
        <div className={`wrap ${styles.missionInner}`}>
          <div className={styles.missionStatement} data-reveal>
            <h2 id="mission-title" data-l="en" lang="en">
              A place to <span>learn.</span>
              <br />
              A reason to <span>build.</span>
              <br />
              A community to <span>grow with.</span>
            </h2>
            <h2 data-l="fr" lang="fr">
              Un lieu pour <span>apprendre.</span>
              <br />
              Une raison de <span>construire.</span>
              <br />
              Une communauté avec qui <span>grandir.</span>
            </h2>
            <svg className={styles.missionThread} viewBox="0 0 600 72" fill="none" aria-hidden="true">
              <path d="M2 36h111c35 0 35-28 70-28s35 56 70 56 35-56 70-56 35 56 70 56 35-28 70-28h135" />
              <circle cx="113" cy="36" r="5" />
              <circle cx="396" cy="64" r="5" />
              <circle cx="600" cy="36" r="5" />
            </svg>
          </div>

          <div className={styles.missionCopy} data-reveal>
            <p className={styles.missionLead}>
              <T
                en="A community-driven conference for the people shaping the future of Python in Cameroon and across Central Africa."
                fr="Une conférence portée par la communauté, pour celles et ceux qui façonnent l’avenir de Python au Cameroun et dans toute l’Afrique centrale."
              />
            </p>
            <p>
              <T
                en="We bring together developers, researchers, students, founders and educators to share what they know, learn from one another and make useful connections. The programme is designed to inspire, teach and welcome people at every stage of their journey."
                fr="Nous réunissons développeurs, chercheurs, étudiants, fondateurs et enseignants pour partager ce qu’ils savent, apprendre les uns des autres et créer des liens utiles. Le programme est pensé pour inspirer, enseigner et accueillir chacun, à chaque étape de son parcours."
              />
            </p>
            <p>
              <T
                en="We believe the Python community grows when more people can take part — that means making room for different backgrounds, languages, experience levels and ideas."
                fr="Nous croyons que la communauté Python grandit quand davantage de personnes peuvent y prendre part — cela veut dire faire de la place à des parcours, des langues, des niveaux d’expérience et des idées différents."
              />
            </p>
            <ul className={styles.formatList} aria-label="Ways to take part at PyCon Cameroon">
              {TOP_FORMATS.map((format) => <li key={format.label.en}><T v={format.label} /></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${styles.values} f-paper`} aria-labelledby="values-title">
        <div className="wrap">
          <header className={styles.valuesHeading} data-reveal>
            <h2 className={styles.sectionTitle} id="values-title">
              <span data-l="en" lang="en">The choices</span>
              <span data-l="fr" lang="fr">Les choix</span>
              <strong data-l="en" lang="en">that make room.</strong>
              <strong data-l="fr" lang="fr">qui font de la place.</strong>
            </h2>
            <p>
              <T en="The small choices that make a community feel like yours." fr="Les petits choix qui font qu’une communauté devient la tienne." />
            </p>
          </header>

          <ol className={styles.valueList} data-stagger>
            {VALUES.map((value, index) => (
              <li className={styles.value} key={value.title.en}>
                <span className={styles.valueNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3><T v={value.title} /></h3>
                  <p><T v={value.body} /></p>
                </div>
                <span className={styles.valueMark} aria-hidden="true">+</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="team" className={`${styles.team} f-river`} aria-labelledby="team-title">
        <div className="wrap">
          <header className={styles.teamHeading} data-reveal>
            <h2 className={styles.sectionTitle} id="team-title">
              <span data-l="en" lang="en">The hands</span>
              <span data-l="fr" lang="fr">Les mains</span>
              <strong data-l="en" lang="en">behind the room.</strong>
              <strong data-l="fr" lang="fr">qui font l’événement.</strong>
            </h2>
            <p>
              <T
                en="The volunteers who brought PyCon Cameroon 2026 to life in Yaoundé — and who are building the next chapter in Douala."
                fr="Les bénévoles qui ont donné vie à PyCon Cameroon 2026 à Yaoundé — et qui écrivent le prochain chapitre à Douala."
              />
            </p>
          </header>

          <ul className={styles.teamList} data-stagger>
            {TEAM.map((person, index) => (
              <li className={styles.member} key={person.name}>
                <figure>
                  <div className={styles.memberPortrait}>
                    <Image src={person.image} alt={person.name} fill sizes="(min-width: 1100px) 23vw, (min-width: 640px) 44vw, 88vw" />
                  </div>
                  <figcaption>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span data-l="en" lang="en">organiser</span>
                    <span data-l="fr" lang="fr">organisation</span>
                  </figcaption>
                </figure>
                <h3>{person.name}</h3>
                <p><T v={person.role} /></p>
                <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label={`${person.name} on LinkedIn`}>
                  LinkedIn <Out />
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.teamInvite} data-reveal>
            <p>
              <T
                en="Interested in joining the organising team? We are always looking for passionate volunteers."
                fr="Envie de rejoindre l’équipe d’organisation ? Nous cherchons toujours des bénévoles passionnés."
              />
            </p>
            <a className="wv-btn wv-btn--sun" href={LINKS.mail('Joining the PyCon Cameroon 2027 team')}>
              <T en="Join our team" fr="Rejoins notre équipe" /> <Out />
            </a>
          </div>
        </div>
      </section>

      <section id="partners" className={`${styles.partners} f-paper`} aria-labelledby="partners-title">
        <div className="wrap">
          <header className={styles.partnersHeading} data-reveal>
            <h2 className={styles.sectionTitle} id="partners-title">
              <span data-l="en" lang="en">Good work</span>
              <span data-l="fr" lang="fr">Le beau travail</span>
              <strong data-l="en" lang="en">travels together.</strong>
              <strong data-l="fr" lang="fr">se fait ensemble.</strong>
            </h2>
            <p>
              <T
                en="We are proud to collaborate with these amazing communities across Africa and beyond — they shared the room with us at PyCon Cameroon 2026."
                fr="Nous sommes fiers de collaborer avec ces formidables communautés d’Afrique et d’ailleurs — elles ont partagé la salle avec nous à PyCon Cameroon 2026."
              />
            </p>
          </header>

          <p className={styles.partnerWallLabel}><span><T en="Community partners" fr="Partenaires communautaires" /></span></p>

          <ul className={styles.partnerList} data-stagger>
            {COMMUNITY_PARTNERS.map((partner, index) => (
              <li key={partner.name}>
                <a
                  href={partner.href}
                  target={partner.href.startsWith('http') ? '_blank' : undefined}
                  rel={partner.href.startsWith('http') ? 'noreferrer' : undefined}
                >
                  <span className={styles.partnerNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <Image className={styles.partnerLogo} src={partner.logo} alt="" width={56} height={56} />
                  <span className={styles.partnerName}>{partner.name}</span>
                  <Out />
                </a>
              </li>
            ))}
          </ul>

          <p className={styles.partnerNote} id="ubucon-note">
            <T
              en="In 2026, the conference also welcomed a dedicated Ubuntu and open-source track with UbuCon Cameroon."
              fr="En 2026, la conférence a aussi accueilli un parcours dédié à Ubuntu et à l’open source avec UbuCon Cameroon."
            />
          </p>
        </div>
      </section>

      <section id="code-of-conduct" className={`${styles.conduct} f-river`} aria-labelledby="coc-title">
        <div className={`wrap ${styles.conductInner}`}>
          <header className={styles.conductHeading} data-reveal>
            <h2 className={styles.sectionTitle} id="coc-title">
              <span data-l="en" lang="en">Care is part</span>
              <span data-l="fr" lang="fr">Prendre soin</span>
              <strong data-l="en" lang="en">of the code.</strong>
              <strong data-l="fr" lang="fr">fait partie du code.</strong>
            </h2>
            <p><T en="How we take care of one another." fr="Comment nous prenons soin les uns des autres." /></p>
          </header>

          <div className={styles.conductBody} data-reveal>
            <p>
              <T
                en="PyCon Cameroon is a harassment-free event for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, religion or sexual orientation. This applies on site and in all our online channels."
                fr="PyCon Cameroon est un événement sans harcèlement pour tout le monde, quels que soient l’âge, la corpulence, le handicap, l’origine ethnique, l’identité et l’expression de genre, le niveau d’expérience, la nationalité, la religion ou l’orientation sexuelle. Cela vaut sur place comme sur tous nos canaux en ligne."
              />
            </p>
            <p>
              <T
                en={
                  <>
                    Harassment is not acceptable in any form. If something happens, tell an organiser or write to{' '}
                    <a href={LINKS.mail('PyCon Cameroon code of conduct report')}>{SITE.email}</a>. Reports are handled with
                    care and in confidence. Participants who violate these rules may be sanctioned or removed from the event at
                    the discretion of the organisers.
                  </>
                }
                fr={
                  <>
                    Le harcèlement n’est acceptable sous aucune forme. S’il se passe quelque chose, préviens un membre de
                    l’organisation ou écris à <a href={LINKS.mail('PyCon Cameroon code of conduct report')}>{SITE.email}</a>.
                    Les signalements sont traités avec soin et en toute confidentialité. Les participants qui enfreignent ces
                    règles peuvent être sanctionnés ou exclus de l’événement, à la discrétion des organisateurs.
                  </>
                }
              />
            </p>
            <a className="wv-btn wv-btn--sun" href={LINKS.codeOfConduct} target="_blank" rel="noreferrer">
              <T en="Read the full code of conduct" fr="Lis le code de conduite complet" /> <Out />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

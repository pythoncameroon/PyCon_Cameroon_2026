import Image from 'next/image';
import Link from '../../../components/LangLink';
import { Arrow } from '../../../components/Mark';
import type { ReactNode } from 'react';
import { pageMetadata } from '../../../lib/seo';
import { SITE, LINKS, UPDATES_SUBJECT, UBUNTU_CM_SOCIAL } from '../../../lib/site';
import UbuConHero from './UbuConHero';
import { UbuntuMark } from '../../../components/UbuntuMark';
import { PageScope } from '../../../components/ui';
import { T, type L } from '../../../components/T';
import './ubucon.css';

export const generateMetadata = pageMetadata({
  title: 'UbuCon Cameroon 2027 | PyCon Cameroon',
  description: 'UbuCon Cameroon returns in 2027 in Douala, co-organized with PyCon Cameroon: a celebration of Ubuntu and open source. Themes and programme are announced after the call for proposals.',
  path: '/ubucon',
  absoluteTitle: true,
});

const topics: { number: string; title: L; description: L }[] = [
  {
    number: '01',
    title: { en: 'Ubuntu & Python', fr: 'Ubuntu et Python' },
    description: {
      en: 'How Python powers Ubuntu development, packaging, system tools, and automation. From apt to Juju, Python is everywhere in Ubuntu.',
      fr: 'Comment Python fait tourner le développement d’Ubuntu, le packaging, les outils système et l’automatisation. D’apt à Juju, Python est partout dans Ubuntu.',
    },
  },
  {
    number: '02',
    title: { en: 'Linux system administration', fr: 'Administration système Linux' },
    description: {
      en: 'Managing Ubuntu servers, desktop environments, networking, and security best practices for developers and sysadmins.',
      fr: 'Gérer des serveurs Ubuntu, des environnements de bureau, le réseau, et les bonnes pratiques de sécurité pour les développeurs et les sysadmins.',
    },
  },
  {
    number: '03',
    title: { en: 'Open source contributions', fr: 'Contributions open source' },
    description: {
      en: 'Getting started with open source, contributing to Ubuntu and upstream projects, and building a portfolio through FOSS.',
      fr: 'Se lancer dans l’open source, contribuer à Ubuntu et aux projets upstream, et construire un portfolio grâce au logiciel libre.',
    },
  },
  {
    number: '04',
    title: { en: 'Cloud & infrastructure', fr: 'Cloud et infrastructure' },
    description: {
      en: 'Ubuntu Server, LXD, MicroK8s, cloud-native development, and deploying Python applications on Ubuntu infrastructure.',
      fr: 'Ubuntu Server, LXD, MicroK8s, le développement cloud native, et le déploiement d’applications Python sur une infrastructure Ubuntu.',
    },
  },
  {
    number: '05',
    title: { en: 'Snap & packaging', fr: 'Snap et packaging' },
    description: {
      en: 'Distributing Python applications as Snaps, building packages for Ubuntu, and understanding the Linux packaging ecosystem.',
      fr: 'Distribuer des applications Python sous forme de Snaps, créer des paquets pour Ubuntu, et comprendre l’écosystème du packaging Linux.',
    },
  },
  {
    number: '06',
    title: { en: 'IoT & embedded', fr: 'IoT et embarqué' },
    description: {
      en: 'Ubuntu Core, Python on embedded devices, IoT solutions, and building smart devices with Ubuntu and Python.',
      fr: 'Ubuntu Core, Python sur les appareils embarqués, les solutions IoT, et la création d’objets connectés avec Ubuntu et Python.',
    },
  },
];

const stats: { value: string; label: L }[] = [
  { value: '1', label: { en: 'Dedicated day', fr: 'Journée dédiée' } },
  { value: '6+', label: { en: 'Talks & workshops', fr: 'Conférences et ateliers' } },
  { value: '2', label: { en: 'Communities united', fr: 'Communautés réunies' } },
  { value: '100%', label: { en: 'Open source', fr: 'Open source' } },
];

/**
 * Like T, but the language wrappers are <bdi>, not <span>: rules such as `.ubu-section-head h2 span`
 * (the accent word) and `.ubu-day-banner > div span` would otherwise style the wrappers too.
 */
function Tb({ en, fr }: { en: ReactNode; fr: ReactNode }) {
  return (
    <>
      <bdi data-l="en" lang="en">{en}</bdi>
      <bdi data-l="fr" lang="fr">{fr}</bdi>
    </>
  );
}

export default function UbuConPage() {
  return (
    <PageScope name="ubucon">
      <div className="ubu-page">
        <UbuConHero />

        <section className="ubu-about f-paper" aria-labelledby="ubu-about-title">
          <div className="wrap ubu-about__grid">
            <div className="ubu-about__copy" data-reveal>
              <p className="ubu-eyebrow"><T en="Ubuntu, together" fr="Ubuntu, ensemble" /></p>
              <h2 id="ubu-about-title">
                <Tb en={<>What is <span>UbuCon?</span></>} fr={<>Qu’est-ce qu’<span>UbuCon ?</span></>} />
              </h2>
              <p>
                <T
                  en={<>
                    UbuCon (Ubuntu Conference) is a community-driven event that brings together Ubuntu enthusiasts,
                    developers, and open source advocates. For the first time in Cameroon, UbuCon Cameroon and PyCon Cameroon
                    came together as co-organizers for a dedicated day of Ubuntu and open source.
                  </>}
                  fr={<>
                    UbuCon (Ubuntu Conference) est un événement porté par la communauté qui rassemble passionnés d’Ubuntu,
                    développeurs et défenseurs de l’open source. Pour la première fois au Cameroun, UbuCon Cameroon et PyCon Cameroon
                    se sont associés en co-organisateurs pour une journée dédiée à Ubuntu et à l’open source.
                  </>}
                />
              </p>
              <p>
                <T
                  en={<>
                    This partnership between PyCon Cameroon and UbuCon Cameroon celebrates the deep relationship between
                    Python and the Ubuntu ecosystem: from system tools and automation to cloud infrastructure and beyond.
                  </>}
                  fr={<>
                    Ce partenariat entre PyCon Cameroon et UbuCon Cameroon célèbre le lien profond entre
                    Python et l’écosystème Ubuntu : des outils système et de l’automatisation jusqu’à l’infrastructure cloud, et au-delà.
                  </>}
                />
              </p>
            </div>
            <figure className="ubu-about__photo" data-reveal>
              <Image
                src="/2026/day2-01.webp"
                alt="UbuCon Cameroon and PyCon Cameroon attendees gathered beneath their shared event banner"
                width={1600}
                height={1066}
                sizes="(min-width: 900px) 48vw, 100vw"
              />
              <figcaption><span><T en="Ubuntu community, Cameroon" fr="Communauté Ubuntu, Cameroun" /></span><span className="ubu-mono">YAOUNDÉ · 2026</span></figcaption>
            </figure>
          </div>
          <div className="wrap ubu-glance" aria-label="UbuCon Cameroon at a glance" data-reveal>
            <dl className="ubu-glance__stats">
              {stats.map((stat, index) => (
                <div className="ubu-stat" key={stat.label.en}>
                  <dt><span className={index % 2 === 1 ? 'ubu-stat__number ubu-stat__number--ubuntu' : 'ubu-stat__number'}>{stat.value}</span></dt>
                  <dd><T v={stat.label} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="ubu-topics f-paper" aria-labelledby="ubu-topics-title">
          <div className="wrap">
            <header className="ubu-section-head" data-reveal>
              <div>
                <p className="ubu-eyebrow"><T en="From the first gathering · 2026" fr="Depuis le premier rassemblement · 2026" /></p>
                <h2 id="ubu-topics-title"><Tb en={<>What we <span>explored</span></>} fr={<>Ce que nous avons <span>exploré</span></>} /></h2>
              </div>
              <p><T en="The subjects of the 2026 gathering. The 2027 themes are announced with the call for proposals." fr="Les sujets du rassemblement 2026. Les thèmes 2027 seront annoncés avec l’appel à propositions." /></p>
            </header>
            <div className="ubu-topics__grid" data-stagger>
              {topics.map((topic, index) => (
                <article className={`ubu-topic ubu-topic--${index % 3}`} key={topic.number}>
                  <span className="ubu-topic__number ubu-mono">{topic.number}</span>
                  <h3><T v={topic.title} /></h3>
                  <p><T v={topic.description} /></p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ubu-world f-night" aria-labelledby="ubu-world-title">
          <div className="wrap ubu-world__inner">
            <div className="ubu-world__copy" data-reveal>
              <p className="ubu-eyebrow"><T en="A global open source community" fr="Une communauté open source mondiale" /></p>
              <h2 id="ubu-world-title"><Tb en={<>Ubuntu is <span>everywhere.</span></>} fr={<>Ubuntu est <span>partout.</span></>} /></h2>
              <p>
                <T
                  en="Discover UbuCon events happening globally and connect with Ubuntu communities wherever they meet."
                  fr="Découvre les événements UbuCon organisés dans le monde entier et rejoins les communautés Ubuntu partout où elles se retrouvent."
                />
              </p>
              <a className="ubu-world__link" href="https://ubuntu.com/community" target="_blank" rel="noreferrer">
                <T en="Explore the Ubuntu community" fr="Explore la communauté Ubuntu" /> <Arrow />
              </a>
              <p className="ubu-world__local">
                <T en="Ubuntu Cameroon:" fr="Ubuntu Cameroun :" />{' '}
                {UBUNTU_CM_SOCIAL.map((link, index) => (
                  <span key={link.href}>
                    {index > 0 && ' · '}
                    <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
                  </span>
                ))}
              </p>
            </div>
            <div className="ubu-world__word" aria-hidden="true" data-reveal>
              <span>UBUNTU</span>
              <span><T en="FOR ALL" fr="POUR TOUS" /></span>
              <i />
              <small className="ubu-mono"><T en="CAMEROON IS PART OF THE STORY" fr="LE CAMEROUN FAIT PARTIE DE L’HISTOIRE" /></small>
            </div>
          </div>
        </section>

        <section className="ubu-schedule f-paper" id="ubu-schedule" aria-labelledby="ubu-schedule-title">
          <div className="wrap">
            <header className="ubu-section-head ubu-section-head--schedule" data-reveal>
              <div>
                <p className="ubu-eyebrow">Douala · {SITE.year}</p>
                <h2 id="ubu-schedule-title"><Tb en={<>The programme is <span>coming soon</span></>} fr={<>Le programme <span>arrive bientôt</span></>} /></h2>
              </div>
              <p>
                <T
                  en={`The ${SITE.year} UbuCon themes and sessions are chosen through the call for proposals and published here once they are set.`}
                  fr={`Les thèmes et les sessions UbuCon ${SITE.year} sont choisis via l’appel à propositions et publiés ici dès qu’ils sont fixés.`}
                />
              </p>
            </header>
            <div className="ubu-day-banner" data-reveal>
              <span className="ubu-day-banner__icon"><UbuntuMark size={52} /></span>
              <div>
                <strong><Tb en={`UbuCon Cameroon ${SITE.year}`} fr={`UbuCon Cameroon ${SITE.year}`} /></strong>
                <span>
                  {SITE.dates
                    ? <T en={`Douala · Co-organized with PyCon Cameroon · ${SITE.dates.label.en}`} fr={`Douala · Co-organisé avec PyCon Cameroon · ${SITE.dates.label.fr}`} />
                    : <T en="Douala · Co-organized with PyCon Cameroon · Date to be announced" fr="Douala · Co-organisé avec PyCon Cameroon · Date à annoncer" />}
                </span>
              </div>
              <span className="ubu-day-banner__tag ubu-mono">{SITE.year}</span>
            </div>
            <p className="ubu-soon-actions">
              <a className="ubu-join__button" href={LINKS.mail(UPDATES_SUBJECT)}><T en="Tell me when it is published" fr="Me prévenir à la publication" /> <Arrow /></a>
              <a className="ubu-world__link ubu-soon-actions__past" href={LINKS.ubucon2026} target="_blank" rel="noreferrer"><T en="See the UbuCon Cameroon 2026 site" fr="Voir le site d’UbuCon Cameroon 2026" /> <Arrow /></a>
            </p>
          </div>
        </section>

        <section className="ubu-join f-river" aria-labelledby="ubu-join-title">
          <div className="wrap ubu-join__inner" data-reveal>
            <p className="ubu-eyebrow">UbuCon Cameroon × PyCon Cameroon</p>
            <h2 id="ubu-join-title"><Tb en={<>Open source is <span>for everyone.</span></>} fr={<>L’open source, c’est <span>pour tout le monde.</span></>} /></h2>
            <p>
              <T
                en={<>Whether you&apos;re an Ubuntu power user or just getting started with Linux, there&apos;s a place for you in the community.</>}
                fr="Que tu sois un pro d’Ubuntu ou que tu débutes tout juste avec Linux, il y a une place pour toi dans la communauté."
              />
            </p>
            <a className="ubu-join__button" href={LINKS.ubucon2026} target="_blank" rel="noreferrer"><T en="See the UbuCon Cameroon 2026 site" fr="Voir le site d’UbuCon Cameroon 2026" /> <Arrow /></a>
          </div>
        </section>
      </div>
    </PageScope>
  );
}

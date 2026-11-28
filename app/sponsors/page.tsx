import Image from 'next/image';
import { Arrow } from '../../components/Mark';
import { Figure, Head, PageScope } from '../../components/ui';
import { Title as WeaveTitle, Weave } from '../../components/Weave';
import { PHOTOS, SPONSORS_2026, STATS_2026 } from '../../content/edition2026';
import { LINKS, SITE } from '../../lib/site';
import { pageMetadata } from '../../lib/seo';
import '../pages.css';
import { T, type L } from '../../components/T';

export const metadata = pageMetadata({
  title: 'Sponsorship',
  description: 'Sponsor PyCon Cameroon 2027 in Douala and see how sponsorship supports lower ticket costs, financial aid, community access and the 2026 partners.',
  path: '/sponsors',
});

const WHY: { title: L; body: L }[] = [
  {
    title: { en: 'Reach the people who write Python here', fr: 'Touche les personnes qui écrivent du Python ici' },
    body: {
      en: 'Students, working developers, data teams and founders from across Cameroon, in one place for several days.',
      fr: 'Étudiants, développeurs en poste, équipes data et fondateurs venus de tout le Cameroun, réunis au même endroit pendant plusieurs jours.',
    },
  },
  {
    title: { en: 'Hire', fr: 'Recrute' },
    body: {
      en: 'A booth and a talk put you in front of developers looking for their next job or internship, in person.',
      fr: 'Un stand et une intervention te placent face à des développeurs qui cherchent leur prochain emploi ou stage, en personne.',
    },
  },
  {
    title: { en: 'Fund access', fr: 'Finance l’accès' },
    body: {
      en: 'Part of every package pays for financial aid: tickets, transport and rooms for people who could not come otherwise.',
      fr: 'Une partie de chaque formule paie l’aide financière : billets, transport et chambres pour celles et ceux qui ne pourraient pas venir autrement.',
    },
  },
];

export default function SponsorsPage() {
  return (
    <PageScope name="inner">
      <section className="sponsor-cover" aria-labelledby="sp-title">
        <Weave className="sponsor-cover__weave" accent />
        <div className="wrap sponsor-cover__in">
          <p className="eyebrow" data-hero>
            <T en="Sponsorship" fr="Sponsoring" /> · {SITE.name} {SITE.year}
          </p>
          <h1 className="h1" id="sp-title">
            <span className="line-mask">
              <span data-hero-line><T en="Put your name" fr="Mets ton nom" /></span>
            </span>
            <span className="line-mask">
              <span data-hero-line><T en="on Douala 2027" fr="sur Douala 2027" /></span>
            </span>
          </h1>
          <div className="sponsor-cover__foot" data-hero>
            <p className="lede"><T en="Tickets stay cheap enough for students because sponsors pay for what tickets don’t." fr="Les billets restent abordables pour les étudiants parce que les sponsors financent ce que les billets ne couvrent pas." /></p>
            <div className="actions">
              <a className="btn sponsor-cover__btn" href={LINKS.mail('Sponsoring PyCon Cameroon 2027')}>
                <T en="Discuss sponsorship" fr="Parlons sponsoring" /> <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="why-title">
        <Head label={<T en="Why sponsor" fr="Pourquoi sponsoriser" />} id="why-title" title={<T en="What your money does" fr="Ce que ton argent finance" />} />
        <div className="split">
          <div data-reveal>
            <Figure photo={PHOTOS.sponsorsSlide} ratio="4 / 3" sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
          <div>
            <dl className="sp-stats" data-stagger>
              {STATS_2026.map((s) => (
                <div key={s.label.en}>
                  <dt className="number">{s.value}</dt>
                  <dd><T en={`${s.label.en} in 2026`} fr={`${s.label.fr} en 2026`} /></dd>
                </div>
              ))}
            </dl>
            <ol className="sp-why" data-stagger>
              {WHY.map((w) => (
                <li key={w.title.en}>
                  <h3 className="h3"><T v={w.title} /></h3>
                  <p className="prose"><T v={w.body} /></p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="thank-you" className="section sponsor-directory-sec" aria-labelledby="ty-title">
        <div className="wrap">
          <Head
            label={<T en="The people behind 2026" fr="Celles et ceux derrière 2026" />}
            id="ty-title"
            title={<T en="Made possible together" fr="Rendu possible ensemble" />}
            aside={<p className="muted" style={{ maxWidth: '34ch' }}><T en="The companies and communities below helped put 500+ people in the room in Yaoundé." fr="Les entreprises et communautés ci-dessous ont aidé à réunir plus de 500 personnes dans la salle à Yaoundé." /></p>}
          />
          <div className="sponsor-directory" role="group" aria-label="2026 sponsors by tier">
            {SPONSORS_2026.map((tier, tierIndex) => (
              <section className={`sponsor-directory__tier${tierIndex < 2 ? ' sponsor-directory__tier--featured' : ''}`} key={tier.tier.en} aria-labelledby={`sponsor-tier-${tierIndex}`}>
                <div className="sponsor-directory__meta">
                  <p className="eyebrow"><T en="2026 supporters" fr="Soutiens 2026" /></p>
                  <h3 className="h3" id={`sponsor-tier-${tierIndex}`}><T v={tier.tier} /></h3>
                </div>
                <ul className="sponsor-directory__logos" data-stagger>
                  {tier.sponsors.map((sponsor) => {
                    const logo = sponsor.logo;
                    const lockup = Boolean(sponsor.lockup);
                    return (
                      <li key={sponsor.name}>
                        <a className={`sponsor-directory__logo${lockup ? ' sponsor-directory__logo--lockup' : ''}${tierIndex < 2 ? ' sponsor-directory__logo--featured' : ''}`} href={sponsor.url} target="_blank" rel="noreferrer" aria-label={`Visit ${sponsor.name} website`}>
                          {logo && <Image src={logo} alt="" aria-hidden="true" width={lockup ? 300 : 88} height={lockup ? 90 : 88} unoptimized />}
                          {!lockup && <span>{sponsor.name}</span>}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="finale sponsor-final-cta f-river" aria-labelledby="sponsor-final-title">
        <div className="wrap finale__in sponsor-final-cta__in">
          <div className="sponsor-final-cta__heading" data-reveal>
            <Weave className="sponsor-final-cta__weave" accent />
            <WeaveTitle
              id="sponsor-final-title"
              lead={<T en="Shape the future" fr="Façonne l’avenir" />}
              main={<T en="of Python in Cameroon." fr="de Python au Cameroun." />}
              className="finale__title sponsor-final-cta__title"
            />
          </div>
          <div className="finale__side">
            <p className="finale__text sponsor-final-cta__text" data-reveal>
              <T
                en="Bring your organisation into the room with the developers, founders and students building with Python. Tell the organisers what you want to achieve and explore a partnership that helps more students take part."
                fr="Fais entrer ton organisation dans la salle avec les développeurs, fondateurs et étudiants qui construisent avec Python. Dis aux organisateurs ce que tu veux accomplir et explore un partenariat qui aide davantage d’étudiants à participer."
              />
            </p>
            <div className="finale__actions" data-reveal>
              <a className="wv-btn wv-btn--sun sponsor-final-cta__button" href={LINKS.mail('Sponsoring PyCon Cameroon 2027')}>
                <T en="Let’s build it together" fr="Construisons-le ensemble" /> <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageScope>
  );
}

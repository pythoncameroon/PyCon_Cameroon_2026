import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '../../components/Mark';
import { Figure, Head, PageScope } from '../../components/ui';
import { Title as WeaveTitle, Weave } from '../../components/Weave';
import { EDITION_2026, FORMATS_2026, KEYNOTES_2026, LANGUAGES_2026, PARTNERS_2026, PHOTOS, SPONSORS_2026, STATS_2026 } from '../../content/edition2026';
import { SPONSOR_TIERS } from '../../content/sponsorship';
import { LINKS } from '../../lib/site';
import { pageMetadata } from '../../lib/seo';
import '../pages.css';
import { T, type L } from '../../components/T';

export const metadata = pageMetadata({
  title: 'Sponsorship',
  description: 'Sponsor PyCon Cameroon 2027 in Douala: reach 500+ Python developers, data teams and founders, hire in person and fund access. Two ways to sponsor, and the 2026 track record.',
  path: '/sponsors',
});

const WHY: { title: L; body: L }[] = [
  {
    title: { en: 'Reach Cameroon’s Python talent', fr: 'Rencontrez les talents Python du Cameroun' },
    body: {
      en: 'Students, working developers, data teams and founders from across the country, in one room for several days. An audience that is hard to reach any other way.',
      fr: 'Étudiants, développeurs en poste, équipes data et fondateurs venus de tout le pays, dans une même salle pendant plusieurs jours. Un public difficile à atteindre autrement.',
    },
  },
  {
    title: { en: 'Hire before others do', fr: 'Recrutez avant vos concurrents' },
    body: {
      en: 'A booth and a talk put you face to face with developers looking for their next job or internship. Meet them before their CV reaches anyone else.',
      fr: 'Un stand et une prise de parole vous mettent en contact direct avec des développeurs à la recherche de leur prochain emploi ou stage. Rencontrez-les avant que leur candidature ne parte ailleurs.',
    },
  },
  {
    title: { en: 'Be the brand that opened the door', fr: 'Soyez l’entreprise qui a ouvert la porte' },
    body: {
      en: 'Part of every package pays for financial aid: tickets, transport and rooms for people who could not come otherwise. The community remembers who made that possible.',
      fr: 'Une partie de chaque formule finance le programme d’aide : billets, transport et hébergement pour celles et ceux qui ne pourraient pas venir autrement. La communauté se souvient des entreprises qui l’ont rendu possible.',
    },
  },
];

/* ——— the 2026 edition, as sponsors would want to see it: everything below is derived from content/ ——— */

const stat = (en: string) => STATS_2026.find((s) => s.label.en === en)?.value ?? '';
const langCount = (en: string) => LANGUAGES_2026.find((l) => l.label.en === en)?.value ?? 0;

const SESSIONS = FORMATS_2026.reduce((sum, f) => sum + f.value, 0);
const SUPPORTERS = SPONSORS_2026.flatMap((tier) => tier.sponsors).length;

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
              <span data-hero-line><T en="on Douala 2027" fr="sur Douala 2027" /></span>
            </span>
          </h1>
          <div className="sponsor-cover__foot" data-hero>
            <p className="lede">
              <T
                en={`${stat('people in the room')} Python developers, data teams, students and founders came to Yaoundé in 2026. In Douala, make your company the one they remember, and the one they want to work for.`}
                fr={`Plus de ${stat('people in the room').replace('+', '')} développeurs Python, équipes data, étudiants et fondateurs sont venus à Yaoundé en 2026. À Douala, faites de votre entreprise celle dont ils se souviennent, et celle où ils souhaitent travailler.`}
              />
            </p>
            <div className="actions">
              <a className="btn sponsor-cover__btn" href={LINKS.mail('Sponsoring PyCon Cameroon 2027')}>
                <T en="Discuss sponsorship" fr="Parlons de votre sponsoring" /> <Arrow />
              </a>
              <a className="link sponsor-cover__jump" href="#offer">
                <T en="See the two ways to sponsor" fr="Voir les deux options" /> <Arrow dir="down" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="offer" className="section sp-offer" aria-labelledby="sp-offer-title">
        <div className="wrap">
          <Head
            label={<T en="2027 · Choose your route" fr="2027 · Deux options" />}
            id="sp-offer-title"
            title={<T en="Two ways to sponsor" fr="Deux façons de devenir sponsor" />}
            aside={
              <p className="muted sp-aside">
                <T
                  en="Take a ready-made package, or tell us what you want to achieve and we build the sponsorship around it. Either way, your brand is in the room."
                  fr="Choisissez une formule clé en main, ou indiquez-nous vos objectifs et nous construisons une offre adaptée. Dans les deux cas, votre marque est présente dans la salle."
                />
              </p>
            }
          />
          <div className="sp-offer__body">
            <div className="sp-offer__lane">
              <h3 className="h3"><T en="Ready-made: choose a tier" fr="Clé en main : choisissez une formule" /></h3>
              <p className="prose sp-offer__lede">
                <T
                  en={`${SPONSOR_TIERS.length} packages, from your logo on the website to the keynote stage. Here is what each one delivered in 2026. Ask us for the 2027 prices.`}
                  fr={`${SPONSOR_TIERS.length} formules, de votre logo sur le site jusqu’à la scène plénière. Voici ce que chacune comprenait en 2026. Les tarifs 2027 sont disponibles sur demande.`}
                />
              </p>
              <ol className="sp-tiers" data-stagger>
                {SPONSOR_TIERS.map((tier) => (
                  <li key={tier.name.en}>
                    <h4 className="sp-tiers__name"><T v={tier.name} /></h4>
                    <ul>
                      {tier.benefits.map((benefit) => (
                        <li key={benefit.en}><T v={benefit} /></li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
              <a className="btn btn--line" href={LINKS.mail('Sponsorship tiers and prices · PyCon Cameroon 2027')}>
                <T en="Get the 2027 prices" fr="Recevoir les tarifs 2027" /> <Arrow />
              </a>
            </div>
            <div className="sp-offer__custom" data-reveal>
              <h3 className="h3"><T en="Made to measure: start from your goal" fr="Sur mesure : partez de votre objectif" /></h3>
              <p>
                <T
                  en="Hiring a data team? Launching a product? Want students to know your name before they graduate? Tell us the result you need and we design the sponsorship around it."
                  fr="Vous recrutez une équipe data ? Vous lancez un produit ? Vous souhaitez que les étudiants connaissent votre nom avant leur diplôme ? Indiquez-nous le résultat attendu et nous concevons le partenariat en conséquence."
                />
              </p>
              <a className="btn sp-offer__btn" href={LINKS.mail('Personalized sponsorship · PyCon Cameroon 2027')}>
                <T en="Plan your sponsorship with us" fr="Construire votre offre avec nous" /> <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="why-title">
        <Head label={<T en="Why sponsor" fr="Pourquoi devenir sponsor" />} id="why-title" title={<T en="What your company gets" fr="Ce que votre entreprise y gagne" />} />
        <div className="split">
          <div data-reveal>
            <Figure photo={PHOTOS.sponsorsSlide} ratio="4 / 3" sizes="(min-width: 900px) 40vw, 100vw" caption={false} />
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

      <section className="section sp-report" aria-labelledby="sp-report-title">
        <div className="wrap">
          <Head label={<T en="2026 · The track record" fr="2026 · Le bilan" />} id="sp-report-title" title={<T en="The edition, in short" fr="L’édition en bref" />} />
          <div className="sp-report__body">
            <dl className="facts sp-report__facts">
              <div><dt><T en="When" fr="Quand" /></dt><dd><T v={EDITION_2026.dates} /></dd></div>
              <div><dt><T en="Where" fr="Où" /></dt><dd>{EDITION_2026.venue}</dd></div>
              <div><dt><T en="People" fr="Public" /></dt><dd><T en={`${stat('people in the room')} in the room`} fr={`${stat('people in the room')} dans la salle`} /></dd></div>
              <div>
                <dt><T en="Sessions" fr="Sessions" /></dt>
                <dd>
                  <T
                    en={`${SESSIONS}: ${langCount('English')} in English, ${langCount('French')} in French, ${langCount('Bilingual')} bilingual`}
                    fr={`${SESSIONS} : ${langCount('English')} en anglais, ${langCount('French')} en français, ${langCount('Bilingual')} bilingues`}
                  />
                </dd>
              </div>
              <div>
                <dt><T en="Speakers" fr="Intervenants" /></dt>
                <dd><T en={`${stat('speakers')} from ${stat('speaker countries')} countries, ${KEYNOTES_2026.length} keynotes`} fr={`${stat('speakers')} venus de ${stat('speaker countries')} pays, dont ${KEYNOTES_2026.length} keynotes`} /></dd>
              </div>
              <div>
                <dt><T en="Support" fr="Soutiens" /></dt>
                <dd><T en={`${SUPPORTERS} sponsors and ${PARTNERS_2026.length} community partners`} fr={`${SUPPORTERS} sponsors et ${PARTNERS_2026.length} partenaires communautaires`} /></dd>
              </div>
            </dl>
            <div className="sp-report__actions">
              <Link className="btn btn--taxi" href="/report/2026">
                <T en="Read the 2026 report" fr="Lire le rapport 2026" /> <Arrow />
              </Link>
              <a className="btn btn--line" data-l="en" lang="en" href={LINKS.reportPdfEn} target="_blank" rel="noreferrer">
                Download the PDF <Arrow dir="out" />
              </a>
              <a className="btn btn--line" data-l="fr" lang="fr" href={LINKS.reportPdfFr} target="_blank" rel="noreferrer">
                Télécharge le PDF <Arrow dir="out" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="thank-you" className="section sponsor-directory-sec" aria-labelledby="ty-title">
        <div className="wrap">
          <Head
            label={<T en="2026 sponsors" fr="Sponsors 2026" />}
            id="ty-title"
            title={<T en="In good company" fr="En bonne compagnie" />}
            aside={<p className="muted" style={{ maxWidth: '34ch' }}><T en={`These companies and communities backed the first edition and put ${stat('people in the room')} people in the room in Yaoundé. Your logo belongs next to theirs.`} fr={`Ces entreprises et communautés ont soutenu la première édition et réuni plus de ${stat('people in the room').replace('+', '')} personnes à Yaoundé. Votre logo a toute sa place à leurs côtés.`} /></p>}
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
              lead={<T en="Shape the future" fr="Façonnez l’avenir" />}
              main={<T en="of Python in Cameroon." fr="de Python au Cameroun." />}
              className="finale__title sponsor-final-cta__title"
            />
          </div>
          <div className="finale__side">
            <p className="finale__text sponsor-final-cta__text" data-reveal>
              <T
                en="Bring your organisation into the room with the developers, founders and students building with Python. Tell the organisers what you want to achieve and explore a partnership that helps more students take part."
                fr="Faites entrer votre organisation dans la salle, aux côtés des développeurs, fondateurs et étudiants qui construisent avec Python. Présentez vos objectifs aux organisateurs et étudions ensemble un partenariat qui permet à davantage d’étudiants de participer."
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

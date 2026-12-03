import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '../../components/Mark';
import { ReportBars } from '../../components/ReportBars';
import { Figure, Head, PageScope } from '../../components/ui';
import { Title as WeaveTitle, Weave } from '../../components/Weave';
import { EDITION_2026, FORMATS_2026, KEYNOTES_2026, LANGUAGES_2026, PARTNERS_2026, PHOTOS, SPONSORS_2026, STATS_2026, type Photo } from '../../content/edition2026';
import { SPEAKERS, TOPICS, TOPIC_LABELS, speakerPhoto } from '../../content/speakers2026';
import { SPONSOR_TIERS } from '../../content/sponsorship';
import { LINKS } from '../../lib/site';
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

/* ——— the 2026 edition, as sponsors would want to see it: everything below is derived from content/ ——— */

const stat = (en: string) => STATS_2026.find((s) => s.label.en === en)?.value ?? '';
const langCount = (en: string) => LANGUAGES_2026.find((l) => l.label.en === en)?.value ?? 0;

/** Topics by the number of talks that covered them, most first. */
const TOPIC_COUNTS = TOPICS.map((topic) => ({ label: TOPIC_LABELS[topic], value: SPEAKERS.filter((s) => s.topics.includes(topic)).length }))
  .filter((t) => t.value > 0)
  .sort((a, b) => b.value - a.value);

/** Every non-keynote speaker with a portrait. */
const FACES = SPEAKERS.flatMap((s) => {
  const photo = speakerPhoto(s.name);
  return photo ? [{ name: s.name, photo }] : [];
});

const VIBE: Photo[] = [PHOTOS.hall, PHOTOS.friends, PHOTOS.workshops, PHOTOS.graffiti, PHOTOS.lunch, PHOTOS.laptops];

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
              <a className="link sponsor-cover__jump" href="#offer">
                <T en="See the two ways to sponsor" fr="Vois les deux façons de sponsoriser" /> <Arrow dir="down" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="why-title">
        <Head label={<T en="Why sponsor" fr="Pourquoi sponsoriser" />} id="why-title" title={<T en="What your support does" fr="Ce que ton soutien permet" />} />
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

      <section className="section sp-knowledge" aria-labelledby="sp-knowledge-title">
        <div className="wrap">
          <Head
            label={<T en="2026 · The knowledge" fr="2026 · Le savoir" />}
            id="sp-knowledge-title"
            title={<T en="What Yaoundé learned" fr="Ce que Yaoundé a appris" />}
            aside={
              <p className="muted sp-aside">
                <T
                  en={`${SESSIONS} sessions over three days, from machine learning to the Python core, in English and French.`}
                  fr={`${SESSIONS} sessions sur trois jours, du machine learning au cœur de Python, en anglais et en français.`}
                />
              </p>
            }
          />
          <div className="report-programme__columns">
            <ReportBars title={<T en="Session formats" fr="Formats des sessions" />} items={FORMATS_2026} max={Math.max(...FORMATS_2026.map((f) => f.value))} />
            <ReportBars title={<T en="Topics, by number of talks" fr="Thèmes, par nombre de conférences" />} items={TOPIC_COUNTS} max={TOPIC_COUNTS[0].value} />
          </div>
        </div>
      </section>

      <section className="section sp-speakers" aria-labelledby="sp-speakers-title">
        <div className="wrap">
          <Head
            label={<T en="2026 · The speakers" fr="2026 · Les intervenants" />}
            id="sp-speakers-title"
            title={<T en={`${stat('speakers')} speakers from ${stat('speaker countries')} countries`} fr={`${stat('speakers')} intervenants venus de ${stat('speaker countries')} pays`} />}
          />
          <ol className="report-keynotes__grid">
            {KEYNOTES_2026.map((keynote) => (
              <li key={keynote.name}>
                <Figure photo={keynote.photo} ratio="4 / 5" sizes="(min-width: 900px) 30vw, 90vw" caption={false} top />
                <p className="eyebrow report-keynotes__day"><T en={`Keynote · ${keynote.day.en}`} fr={`Keynote · ${keynote.day.fr}`} /></p>
                <h3 className="h3">{keynote.name}</h3>
                <p className="muted">{keynote.role}</p>
                <p className="report-keynotes__talk"><T en={<>“{keynote.talk}”</>} fr={<>« {keynote.talk} »</>} /></p>
              </li>
            ))}
          </ol>
          <h3 className="h3 sp-faces__title"><T en={`And ${FACES.length} more on stage`} fr={`Et ${FACES.length} autres sur scène`} /></h3>
          <ul className="sp-faces">
            {FACES.map((face) => (
              <li key={face.name}>
                <Image src={face.photo} alt="" width={160} height={160} sizes="(min-width: 900px) 9vw, 22vw" />
                <span>{face.name}</span>
              </li>
            ))}
            <li className="sp-faces__more">
              <a href="https://cm.pycon.org/2026/en/speakers" target="_blank" rel="noreferrer">
                <T en="Every speaker and their talk" fr="Chaque intervenant et sa conférence" /> <Arrow dir="out" />
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="section deep sp-vibe" aria-labelledby="sp-vibe-title">
        <div className="wrap">
          <Head
            label={<T en="2026 · The vibe" fr="2026 · L’ambiance" />}
            id="sp-vibe-title"
            title={<T en="More than talks: three days together" fr="Plus que des conférences : trois jours ensemble" />}
          />
          <ul className="sp-vibe__grid">
            {VIBE.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <div className="sp-vibe__frame">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 900px) 40vw, 50vw" />
                  </div>
                  {photo.caption && <figcaption><T v={photo.caption} /></figcaption>}
                </figure>
              </li>
            ))}
          </ul>
          <p className="sp-vibe__credit"><T en="Photos: PyCon Cameroon 2026" fr="Photos : PyCon Cameroon 2026" /></p>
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

      <section className="section wrap sp-report" aria-labelledby="sp-report-title">
        <Head label={<T en="2026 · The report" fr="2026 · Le rapport" />} id="sp-report-title" title={<T en="The edition, in short" fr="L’édition en bref" />} />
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
              <T en="Read the 2026 report" fr="Lis le rapport 2026" /> <Arrow />
            </Link>
            <a className="btn btn--line" data-l="en" lang="en" href={LINKS.reportPdfEn} target="_blank" rel="noreferrer">
              Download the PDF <Arrow dir="out" />
            </a>
            <a className="btn btn--line" data-l="fr" lang="fr" href={LINKS.reportPdfFr} target="_blank" rel="noreferrer">
              Télécharge le PDF <Arrow dir="out" />
            </a>
          </div>
        </div>
      </section>

      <section id="offer" className="section sp-offer" aria-labelledby="sp-offer-title">
        <div className="wrap">
          <Head
            label={<T en="2027 · The offer" fr="2027 · L’offre" />}
            id="sp-offer-title"
            title={<T en="Two ways to sponsor" fr="Deux façons de sponsoriser" />}
            aside={
              <p className="muted sp-aside">
                <T
                  en="The same two routes as the first edition: a tier with set benefits, or a sponsorship shaped around your goal."
                  fr="Les deux mêmes voies que pour la première édition : une formule aux avantages définis, ou un sponsoring construit autour de ton objectif."
                />
              </p>
            }
          />
          <div className="sp-offer__body">
            <div className="sp-offer__lane">
              <h3 className="h3"><T en="Traditional: choose a tier" fr="Traditionnel : choisis une formule" /></h3>
              <p className="prose sp-offer__lede">
                <T
                  en={`${SPONSOR_TIERS.length} tiers, each with set benefits. Below is what each tier carried in 2026. Ask the organisers for the 2027 prices.`}
                  fr={`${SPONSOR_TIERS.length} formules, chacune avec des avantages définis. Voici ce que chaque formule comprenait en 2026. Demande les tarifs 2027 aux organisateurs.`}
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
                <T en="Ask for the 2027 prices" fr="Demande les tarifs 2027" /> <Arrow />
              </a>
            </div>
            <div className="sp-offer__custom" data-reveal>
              <h3 className="h3"><T en="Personalized: start from your goal" fr="Personnalisé : pars de ton objectif" /></h3>
              <p>
                <T
                  en="No tier fits? Tell the organisers what you want to achieve, whether that is hiring, visibility or helping students attend, and we shape the sponsorship around it."
                  fr="Aucune formule ne te convient ? Dis aux organisateurs ce que tu veux accomplir, que ce soit recruter, gagner en visibilité ou aider des étudiants à venir, et nous construisons le sponsoring autour de cet objectif."
                />
              </p>
              <a className="btn sp-offer__btn" href={LINKS.mail('Personalized sponsorship · PyCon Cameroon 2027')}>
                <T en="Plan a personalized sponsorship" fr="Prépare un sponsoring personnalisé" /> <Arrow />
              </a>
            </div>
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

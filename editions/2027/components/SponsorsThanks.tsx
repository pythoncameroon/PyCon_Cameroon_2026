import Image from 'next/image';
import { SPONSORS_2026 } from '../content/edition2026';
import { Head } from './ui';
import { T } from './T';
import '../app/[lang]/pages.css';

/**
 * "They supported us": the 2026 sponsors by tier. Shown on the Sponsors page and on the home page,
 * so both always list the same companies the same way. The wrapper opts into the 'inner' styles
 * (pages.css) wherever it is placed, the home page included.
 */
export default function SponsorsThanks() {
  return (
    <div data-page="inner">
      <section id="thank-you" className="section sponsor-directory-sec" aria-labelledby="ty-title">
        <div className="wrap">
          <Head
            label={<T en="2026 sponsors" fr="Sponsors 2026" />}
            id="ty-title"
            title={<T en="They supported us." fr="Ils nous ont soutenus." />}
            aside={
              <p className="muted" style={{ maxWidth: '34ch' }}>
                <T
                  en="These companies and communities backed the first PyCon Cameroon, in Yaoundé in 2026, and helped bring more than 500 people together. Thank you."
                  fr="Ces entreprises et communautés ont soutenu la première PyCon Cameroon, à Yaoundé en 2026, et ont aidé à réunir plus de 500 personnes. Merci."
                />
              </p>
            }
          />
          <div className="sponsor-directory" role="group" aria-label="2026 sponsors by tier">
            {SPONSORS_2026.map((tier, tierIndex) => (
              <section
                className={`sponsor-directory__tier${tierIndex < 2 ? ' sponsor-directory__tier--featured' : ''}`}
                key={tier.tier.en}
                aria-labelledby={`sponsor-tier-${tierIndex}`}
              >
                <div className="sponsor-directory__meta">
                  <p className="eyebrow"><T en="2026 supporters" fr="Soutiens 2026" /></p>
                  <h3 className="h3" id={`sponsor-tier-${tierIndex}`}><T v={tier.tier} /></h3>
                </div>
                <ul className="sponsor-directory__logos" data-stagger>
                  {tier.sponsors.map((sponsor) => {
                    const lockup = Boolean(sponsor.lockup);
                    const featured = tierIndex < 2;
                    return (
                      <li key={sponsor.name}>
                        <a
                          className={`sponsor-directory__logo${lockup ? ' sponsor-directory__logo--lockup' : ''}${featured ? ' sponsor-directory__logo--featured' : ''}`}
                          href={sponsor.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={sponsor.name}
                        >
                          {sponsor.logo && (
                            <Image src={sponsor.logo} alt="" aria-hidden="true" width={lockup ? 300 : 88} height={lockup ? 90 : 88} unoptimized />
                          )}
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
    </div>
  );
}

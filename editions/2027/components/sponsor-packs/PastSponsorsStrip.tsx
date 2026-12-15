import Image from 'next/image';
import { SPONSORS_2026 } from '../../content/edition2026';
import { T } from '../T';

/**
 * A footnote of proof under the packs: the 2026 sponsors as one quiet row of logos, tiers left out.
 * The full tier-by-tier list stays in SponsorsThanks, which the home page uses.
 */
export default function PastSponsorsStrip() {
  const sponsors = SPONSORS_2026.flatMap((tier) => tier.sponsors);
  return (
    <section className="sp-past" aria-labelledby="sp-past-title">
      <div className="wrap">
        <p className="sp-past__title eyebrow" id="sp-past-title">
          <T en="They were there in 2026" fr="Ils étaient là en 2026" />
        </p>
        <ul className="sp-past__logos">
          {sponsors.map((sponsor) => {
            const lockup = Boolean(sponsor.lockup);
            return (
              <li key={sponsor.name}>
                <a
                  className={`sp-past__logo${lockup ? ' sp-past__logo--lockup' : ''}`}
                  href={sponsor.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={sponsor.name}
                >
                  {sponsor.logo && <Image src={sponsor.logo} alt="" aria-hidden="true" width={lockup ? 300 : 88} height={lockup ? 90 : 88} />}
                  {!lockup && <span>{sponsor.name}</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

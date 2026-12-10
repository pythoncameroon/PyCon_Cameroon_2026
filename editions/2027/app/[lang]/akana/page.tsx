import type { Metadata } from 'next';
import Image from 'next/image';
import { Arrow } from '../../../components/Mark';
import { PageScope } from '../../../components/ui';
import { Weave } from '../../../components/Weave';
import { T } from '../../../components/T';
import { SITE } from '../../../lib/site';
import { langAlternates, langFrom, type LangParams } from '../../../lib/seo';
import './akana.css';

const PROFILE_URL = `${SITE.url}/en/akana`;
const PROFILE_IMAGE = `${SITE.url}/akana-profile.webp`;
const PORTFOLIO_URL = 'https://almight.me/';
const PERSON_ID = `${PROFILE_URL}#akana-signing-josias-aaron`;
const DESCRIPTION =
  'Akana Signing Josias Aaron, known by the pseudonym and personal brand Almight, built the PyCon Cameroon 2027 website.';
const PROFILE_TITLE = 'Akana Signing Josias Aaron · Almight';

export async function generateMetadata(props: LangParams): Promise<Metadata> {
  return {
  title: { absolute: PROFILE_TITLE },
  description: DESCRIPTION,
  keywords: ['Akana Signing Josias Aaron', 'Almight', 'Almight portfolio', 'PyCon Cameroon website creator'],
  alternates: langAlternates(await langFrom(props), '/akana'),
  openGraph: {
    type: 'profile',
    username: 'Almight',
    siteName: 'PyCon Cameroon 2027',
    title: PROFILE_TITLE,
    description: DESCRIPTION,
    url: PROFILE_URL,
    images: [{ url: PROFILE_IMAGE, width: 1024, height: 1024, alt: 'Portrait of AKANA SIGNING JOSIAS AARON, known as Almight' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PROFILE_TITLE,
    description: DESCRIPTION,
    images: [PROFILE_IMAGE],
  },
  };
}

const PROFILE_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${PROFILE_URL}#profile`,
  url: PROFILE_URL,
  name: PROFILE_TITLE,
  mainEntity: { '@id': PERSON_ID },
};

const LINKS = [
  { name: 'Portfolio', host: 'almight.me', href: PORTFOLIO_URL },
  { name: 'LinkedIn', host: 'linkedin.com/in/akana-signing-josias-aaron', href: 'https://www.linkedin.com/in/akana-signing-josias-aaron' },
  { name: 'GitHub', host: 'github.com/Josiasange37', href: 'https://github.com/Josiasange37' },
];

export default function AkanaPage() {
  return (
    <PageScope name="akana">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_LD) }} />
      <section className="akana" aria-labelledby="page-title">
        <div className="wrap akana__in">
          <figure className="akana__print">
            <div className="akana__frame">
              <Image
                className="akana__portrait"
                src="/akana-profile.webp"
                alt="Portrait of AKANA SIGNING JOSIAS AARON, known as Almight"
                width={1024}
                height={1024}
                priority
                sizes="(min-width: 960px) 30vw, 64vw"
              />
            </div>
          </figure>

          <div className="akana__text">
            <Weave className="akana__weave" accent />
            <h1 className="akana__title" id="page-title">
              <span className="line-mask">
                <span data-hero-line className="akana__alias">
                  Almight
                </span>
              </span>
              <span className="line-mask">
                <span data-hero-line className="akana__name">
                  Akana Signing Josias Aaron
                </span>
              </span>
            </h1>
            <p className="akana__lede" data-hero>
              <T
                en={DESCRIPTION}
                fr="Akana Signing Josias Aaron, connu sous le pseudonyme et la marque personnelle Almight, a réalisé le site web de PyCon Cameroon 2027."
              />
            </p>

            <nav className="akana__links" aria-label="Akana Signing Josias Aaron's profiles" data-stagger>
              {LINKS.map((l) => (
                <a key={l.href} className="akana__link" href={l.href} target="_blank" rel="noreferrer">
                  <span className="akana__link-name">{l.name}</span>
                  <span className="akana__link-host">{l.host}</span>
                  <Arrow dir="out" />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </PageScope>
  );
}

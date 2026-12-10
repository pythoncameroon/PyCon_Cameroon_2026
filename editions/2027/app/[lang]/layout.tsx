import type { Metadata, Viewport } from 'next';
import './globals.css';
import './dark-theme.css';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import MotionProvider from '../../components/MotionProvider';
import { LangProvider } from '../../lib/i18n';
import { LANGS, isLang } from '../../lib/locale';
import { notFound } from 'next/navigation';
import { SITE, SOCIAL } from '../../lib/site';
import { T } from '../../components/T';
import { BOOT, FONT_CLASSES } from '../shell';

const description =
  'Join PyCon Cameroon 2027 in Douala, Cameroon, from 26 to 28 August 2027, for Python talks and workshops in English and French, with developers, students and researchers from across Africa.';

const PYCON_URL = `${SITE.url}/`;
const AKANA_PROFILE_URL = `${PYCON_URL}en/akana`;
const AKANA_PERSON_ID = `${AKANA_PROFILE_URL}#akana-signing-josias-aaron`;
const ALMIGHT_BRAND_ID = `${AKANA_PROFILE_URL}#almight`;

export const metadata: Metadata = {
  metadataBase: new URL('https://cm.pycon.org'),
  title: { default: `${SITE.name} ${SITE.year} · Python Conference in ${SITE.city}`, template: `%s · ${SITE.name} ${SITE.year}` },
  description,
  applicationName: `${SITE.name} ${SITE.year}`,
  creator: 'Almight · Akana Signing Josias Aaron',
  keywords: ['PyCon', 'PyCon Cameroon', 'Python', 'Douala', 'Cameroon', 'conference', 'Django', 'Python Cameroon'],
  openGraph: {
    type: 'website',
    siteName: `${SITE.name} ${SITE.year}`,
    title: `${SITE.name} ${SITE.year} · Python Conference in ${SITE.city}`,
    description,
    url: PYCON_URL,
  },
  twitter: { card: 'summary_large_image', site: '@PythonCameroon' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#19264c' },
    { media: '(prefers-color-scheme: light)', color: '#f4edda' },
  ],
};


const SITE_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${PYCON_URL}#organization`,
      name: 'Python Cameroon',
      url: PYCON_URL,
      email: SITE.email,
      logo: `${PYCON_URL}hero/badge.webp`,
      sameAs: SOCIAL.map(({ href }) => href),
    },
    {
      '@type': 'WebSite',
      '@id': `${PYCON_URL}#website`,
      name: `${SITE.name} ${SITE.year}`,
      url: PYCON_URL,
      publisher: { '@id': `${PYCON_URL}#organization` },
      creator: { '@id': AKANA_PERSON_ID },
    },
    {
      '@type': 'Brand',
      '@id': ALMIGHT_BRAND_ID,
      name: 'Almight',
      url: 'https://almight.me/',
    },
    {
      '@type': 'Person',
      '@id': AKANA_PERSON_ID,
      name: 'Akana Signing Josias Aaron',
      alternateName: 'Almight',
      brand: { '@id': ALMIGHT_BRAND_ID },
      url: AKANA_PROFILE_URL,
      image: `${PYCON_URL}akana-profile.webp`,
      sameAs: [
        'https://www.linkedin.com/in/akana-signing-josias-aaron',
        'https://github.com/Josiasange37',
        'https://almight.me/',
      ],
      mainEntityOfPage: AKANA_PROFILE_URL,
    },
  ],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={FONT_CLASSES} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_LD) }} />
      </head>
      <body>
        <a className="skip" href="#main">
          <T en="Skip to content" fr="Aller au contenu" />
        </a>
        <LangProvider lang={lang}>
          <MotionProvider />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}

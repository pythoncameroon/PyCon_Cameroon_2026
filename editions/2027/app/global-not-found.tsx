import type { Metadata } from 'next';
import './[lang]/globals.css';
import './[lang]/dark-theme.css';
import Footer from '../components/Footer';
import Header from '../components/Header';
import PathLangProvider from '../components/PathLangProvider';
import { SITE } from '../lib/site';
import NotFound from './[lang]/not-found';
import { BOOT, FONT_CLASSES } from './shell';

export const metadata: Metadata = {
  title: `Page not found · ${SITE.name} ${SITE.year}`,
  robots: { index: false },
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const LANG_FROM_PATH = `try{var s=location.pathname.slice(${JSON.stringify(BASE_PATH)}.length).split('/')[1];if(s==='fr'||s==='en')document.documentElement.lang=s}catch(e){}`;

export default function GlobalNotFound() {
  return (
    <html lang="en" className={FONT_CLASSES} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT + LANG_FROM_PATH }} />
      </head>
      <body>
        <PathLangProvider>
          <Header />
          <main id="main">
            <NotFound />
          </main>
          <Footer />
        </PathLangProvider>
      </body>
    </html>
  );
}

export type Lang = 'en' | 'fr';

export const LANGS: readonly Lang[] = ['en', 'fr'];

export const isLang = (value: string | undefined): value is Lang => value === 'en' || value === 'fr';

export function stripLang(path: string) {
  return path.replace(/^\/(en|fr)(?=\/|$)/, '') || '/';
}

export function localePath(lang: Lang, href: string) {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const path = stripLang(href);
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

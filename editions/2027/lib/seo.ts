import type { Metadata } from 'next';
import { SITE } from './site';
import { LANGS, isLang, localePath, type Lang } from './locale';

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
};

export type LangParams = { params: Promise<{ lang: string }> };

export function pageUrl(lang: Lang, path: string) {
  return `${SITE.url}${localePath(lang, path)}`;
}

export function langAlternates(lang: Lang, path: string): NonNullable<Metadata['alternates']> {
  return {
    canonical: pageUrl(lang, path),
    languages: { ...Object.fromEntries(LANGS.map((l) => [l, pageUrl(l, path)])), 'x-default': pageUrl('en', path) },
  };
}

export async function langFrom({ params }: LangParams): Promise<Lang> {
  const { lang } = await params;
  return isLang(lang) ? lang : 'en';
}

export function pageMetadata({ title, description, path, absoluteTitle = false }: PageMetadataInput) {
  const resolvedTitle = absoluteTitle ? title : `${title} · ${SITE.name} ${SITE.year}`;

  return async (props: LangParams): Promise<Metadata> => {
    const lang = await langFrom(props);
    return {
      title: absoluteTitle ? { absolute: title } : title,
      description,
      alternates: langAlternates(lang, path),
      openGraph: {
        type: 'website',
        siteName: SITE.name,
        title: resolvedTitle,
        description,
        url: pageUrl(lang, path),
        locale: lang === 'fr' ? 'fr_FR' : 'en_US',
        images: [{ url: `${SITE.url}/${lang}/opengraph-image`, width: 1200, height: 630, type: 'image/png' }],
      },
    };
  };
}

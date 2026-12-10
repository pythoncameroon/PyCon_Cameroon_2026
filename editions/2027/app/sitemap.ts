import type { MetadataRoute } from 'next';
import { SITE } from '../lib/site';
import { LANGS, localePath } from '../lib/locale';
import { KEYNOTES_2026, PARTNERS_2026, PHOTOS, SPONSORS_2026, TEAM } from '../content/edition2026';
import { SPEAKER_PHOTOS_2026 } from '../content/speakers2026';

const BASE = SITE.url;
const ROUTES = ['', '/about', '/ubucon', '/speakers', '/sponsors', '/attend', '/tickets', '/financial-aid', '/code-of-conduct', '/venue', '/akana'];

const keynotePhotos = KEYNOTES_2026.map((keynote) => keynote.photo.src);
const speakerPhotos = Object.values(SPEAKER_PHOTOS_2026);
const sponsorLogos = SPONSORS_2026.flatMap((tier) => tier.sponsors.flatMap((sponsor) => sponsor.logo ? [sponsor.logo] : []));
const partnerLogos = PARTNERS_2026.map((partner) => partner.logo);

const IMAGES_BY_ROUTE: Record<string, string[]> = {
  '': [
    '/hero/badge.webp',
    '/hero/statue-woven.webp',
    '/hero/badge-large.webp',
    PHOTOS.closing.src,
    PHOTOS.hall.src,
    PHOTOS.laptops.src,
    PHOTOS.friends.src,
    PHOTOS.graffiti.src,
    ...keynotePhotos,
    ...sponsorLogos,
  ],
  '/about': [
    PHOTOS.hands.src,
    PHOTOS.notes.src,
    PHOTOS.lunch.src,
    ...TEAM.map((person) => person.image),
    ...partnerLogos,
  ],
  '/speakers': [PHOTOS.hands.src, PHOTOS.workshops.src, PHOTOS.notes.src],
  '/venue': [
    '/hero/statue.webp',
    '/venue/nouvelle-liberte.webp',
    '/venue/pagode-douala.webp',
    '/venue/cathedrale-douala.webp',
    '/venue/wouri-bridge.webp',
  ],
  '/akana': ['/akana-profile.webp'],
  '/tickets': ['/tickets/early-bird.webp', '/tickets/normal-rate.webp', '/tickets/on-site.webp'],
  '/sponsors': sponsorLogos,
  '/ubucon': [
    '/ubuntu-cameroon/ubucon.svg',
    PHOTOS.adonis.src,
    SPEAKER_PHOTOS_2026['Muluh Azinwi Success Ndahi’li'],
    SPEAKER_PHOTOS_2026['Edmond Makolle'],
    SPEAKER_PHOTOS_2026['Steve Yonkeu'],
    SPEAKER_PHOTOS_2026['Daniele Procida'],
    SPEAKER_PHOTOS_2026['Pedro Leão da Cruz'],
    SPEAKER_PHOTOS_2026['Jean Marc Wogue'],
    SPEAKER_PHOTOS_2026['Ariane Djeupang J'],
  ],
};

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap((route) => {
    const imagePaths = [...new Set(IMAGES_BY_ROUTE[route] ?? [])];
    const urlFor = (lang: (typeof LANGS)[number]) => `${BASE}${localePath(lang, route || '/')}`;

    return LANGS.map((lang) => ({
      url: urlFor(lang),
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, urlFor(l)])) },
      ...(imagePaths.length > 0 && { images: imagePaths.map((path) => `${BASE}${path}`) }),
    }));
  });
}

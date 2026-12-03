import type { L } from '../components/T';
/** The 2026 edition in Yaoundé: the recap shown across the 2027 site. Source: the 2026 report. */

export const EDITION_2026 = {
  name: 'PyCon Cameroon 2026',
  city: 'Yaoundé',
  dates: { en: '17–19 September 2026', fr: '17–19 septembre 2026' } as L,
  venue: 'Girafe Hôtel, Elig-Essono, Yaoundé',
};

export const STATS_2026 = [
  { value: '500+', label: { en: 'people in the room', fr: 'personnes dans la salle' } as L },
  { value: '34', label: { en: 'speakers', fr: 'intervenants' } as L },
  { value: '37', label: { en: 'sessions', fr: 'sessions' } as L },
  { value: '6', label: { en: 'speaker countries', fr: 'pays d’intervenants' } as L },
];

export const FORMATS_2026 = [
  { label: { en: 'Talks', fr: 'Conférences' } as L, value: 26 },
  { label: { en: 'Workshops', fr: 'Ateliers' } as L, value: 7 },
  { label: { en: 'Keynotes', fr: 'Keynotes' } as L, value: 3 },
  { label: { en: 'Panel', fr: 'Panel' } as L, value: 1 },
];

export const LANGUAGES_2026 = [
  { label: { en: 'English', fr: 'Anglais' } as L, value: 18 },
  { label: { en: 'Bilingual', fr: 'Bilingue' } as L, value: 10 },
  { label: { en: 'French', fr: 'Français' } as L, value: 9 },
];

export type Photo = { src: string; alt: string; caption?: string | L };

const p = (file: string, alt: string, caption?: string | L): Photo => ({ src: `/2026/${file}.webp`, alt, caption });

export const PHOTOS = {
  closing: p('day3-01', 'Hundreds of attendees cheering at the front of the hall at the end of PyCon Cameroon 2026', { en: 'Closing session, day 3, Yaoundé', fr: 'Cérémonie de clôture, jour 3, Yaoundé' }),
  hall: p('day1-01', 'A packed hall of attendees raising their arms in front of the conference backdrop', { en: 'Day 1, the main hall', fr: 'Jour 1, la grande salle' }),
  attendees: p('cover', 'PyCon Cameroon 2026 attendees grouped in front of the conference backdrop', { en: 'Attendees · PyCon Cameroon 2026', fr: 'Participants · PyCon Cameroon 2026' }),
  keynote: p('day1-02', 'Sarah Abderemane giving the opening keynote with a microphone beside the projection screen', { en: 'Opening keynote', fr: 'Keynote d’ouverture' }),
  panel: p('day3-03', 'Five panellists seated on stage during the panel on tech jobs and AI', { en: 'Panel on tech jobs and AI', fr: 'Panel sur les métiers de la tech et l’IA' }),
  workshops: p('day2-02', 'A wide hall of attendees working on laptops at round tables', { en: 'Workshop hall, day 2', fr: 'Salle des ateliers, jour 2' }),
  hands: p('day1-06', 'Audience members raising their hands during a session', { en: 'Questions from the floor', fr: 'Questions du public' }),
  laptops: p('day2-06', 'Attendees at a round table with sticker-covered laptops, working together', { en: 'Hands-on workshop', fr: 'Atelier pratique' }),
  friends: p('day2-07', 'Three attendees in conference T-shirts hugging and smiling', { en: 'Between sessions', fr: 'Entre deux sessions' }),
  graffiti: p('day3-05', 'A live graffiti canvas reading PyCon Cameroon held up on stage', { en: 'Live graffiti, day 3', fr: 'Graffiti en direct, jour 3' }),
  lunch: p('day1-05', 'A smiling attendee holding a plate of food at lunch', { en: 'Lunch together', fr: 'Déjeuner ensemble' }),
  lineup: p('day3-07', 'People gathered on stage during the PyCon Cameroon 2026 closing ceremony', { en: 'Closing ceremony · day 3', fr: 'Cérémonie de clôture · jour 3' }),
  sponsorsSlide: p('day1-09', 'The host thanking sponsors in front of a projected slide of sponsor logos', { en: 'Thanking the sponsors', fr: 'Merci aux sponsors' }),
  notes: p('day1-08', 'Two attendees taking handwritten notes during a talk', { en: 'Taking notes', fr: 'Prise de notes' }),
  sarah: p('day1-02', 'Sarah Abderemane on stage'),
  adonis: p('day2-04', 'Adonis Simo speaking with a handheld microphone'),
  veliswa: p('day3-02', 'Veliswa Boya laughing on stage'),
};

export type Keynote = {
  name: string;
  role: string;
  talk: string;
  day: L;
  lang: 'EN' | 'FR';
  photo: Photo;
};

export const KEYNOTES_2026: Keynote[] = [
  {
    name: 'Sarah Abderemane',
    role: 'Software engineer, accessibility advocate, Microsoft MVP',
    talk: 'La Tech, je t’aime, moi non plus',
    day: { en: 'Day 1 · 17 September', fr: 'Jour 1 · 17 septembre' },
    lang: 'FR',
    photo: PHOTOS.sarah,
  },
  {
    name: 'Adonis Simo',
    role: 'Product builder at Martha IA, 3× AWS Certified',
    talk: 'Building a SaaS in Africa to the World',
    day: { en: 'Day 2 · 18 September', fr: 'Jour 2 · 18 septembre' },
    lang: 'FR',
    photo: PHOTOS.adonis,
  },
  {
    name: 'Veliswa Boya',
    role: 'Senior Developer Advocate at AWS',
    talk: 'AI Can Code, But It Can’t Think Like You (Yet): The Human in the Loop',
    day: { en: 'Day 3 · 19 September', fr: 'Jour 3 · 19 septembre' },
    lang: 'EN',
    photo: PHOTOS.veliswa,
  },
];

export type Sponsor = { name: string; url: string; logo?: string; lockup?: boolean };
export type Tier = { tier: L; sponsors: Sponsor[] };

export const SPONSORS_2026: Tier[] = [
  { tier: { en: 'Diamond', fr: 'Diamant' }, sponsors: [{ name: 'Canonical', url: 'https://canonical.com/', logo: '/sponsors/canonical.svg' }] },
  { tier: { en: 'Speaker dinner', fr: 'Dîner des intervenants' }, sponsors: [{ name: 'AWS', url: 'https://aws.amazon.com/', logo: '/sponsors/aws.png', lockup: true }] },
  {
    tier: { en: 'Bronze', fr: 'Bronze' },
    sponsors: [
      { name: 'Apify', url: 'https://apify.com/', logo: '/sponsors/apify.svg', lockup: true },
      { name: 'Valkey', url: 'https://valkey.io/', logo: '/sponsors/valkey.svg' },
      { name: 'SupraPay', url: 'https://www.suprapay.io/', logo: '/sponsors/suprapay.svg' },
      { name: 'Trust Consulting', url: 'https://www.linkedin.com/company/trust-consulting-sarl', logo: '/sponsors/trust-consulting.webp', lockup: true },
    ],
  },
  {
    tier: { en: 'Community', fr: 'Communauté' },
    sponsors: [
      { name: 'Black Python Devs', url: 'https://blackpythondevs.com/', logo: '/sponsors/black-python-devs.webp', lockup: true },
      { name: 'CHAOSS', url: 'https://chaoss.community/', logo: '/sponsors/chaoss.png', lockup: true },
      { name: 'Django Software Foundation', url: 'https://www.djangoproject.com/foundation/', logo: '/sponsors/django.svg' },
      { name: 'JetBrains', url: 'https://www.jetbrains.com/', logo: '/sponsors/jetbrains.svg' },
      { name: 'DEFNA', url: 'https://www.defna.org/', logo: '/sponsors/defna.png', lockup: true },
    ],
  },
  { tier: { en: 'Hosting', fr: 'Hébergement' }, sponsors: [{ name: 'PythonAnywhere', url: 'https://www.pythonanywhere.com/', logo: '/sponsors/pythonanywhere.svg' }] },
];

export const PARTNERS_2026 = [
  { name: 'Django Cameroon', url: 'https://djangocameroon.org/' },
  { name: 'AWS User Group Douala', url: 'https://dla.awscmr.com/' },
  { name: 'Angular Cameroon', url: 'https://ngcameroon.org/' },
  { name: 'GDG Yaoundé', url: 'https://gdg.community.dev/gdg-yaounde' },
  { name: 'Microsoft User Group Cameroon', url: 'https://t.me/+uOFiAi93Sr42Nzhk' },
  { name: 'Onyani', url: 'https://onyani.com/' },
  { name: 'Reckot', url: 'https://reckot.com/' },
];

// Portraits and titles are from the official PyCon Cameroon 2026 About page.
export const TEAM = [
  { name: 'Steve Yonkeu', role: { en: 'Lead Python Cameroon', fr: 'Responsable de Python Cameroon' } as L, image: '/about/team-2026/steve-yonkeu.webp', linkedin: 'https://www.linkedin.com/in/yokwejuste' },
  { name: 'Edmond Makolle', role: { en: 'Co-lead · Mentorship and learning', fr: 'Co-responsable · Mentorat et apprentissage' } as L, image: '/about/team-2026/edmond-makolle.webp', linkedin: 'https://www.linkedin.com/in/edmondmakolle' },
  { name: 'Ange Demanou', role: { en: 'Social media manager', fr: 'Responsable des réseaux sociaux' } as L, image: '/about/team-2026/ange-demanou.webp', linkedin: 'https://www.linkedin.com/in/ange-demanou-367466340' },
  { name: 'Djoko Christian', role: { en: 'Open source coordinator', fr: 'Coordinateur open source' } as L, image: '/about/team-2026/djoko-christian.webp', linkedin: 'https://www.linkedin.com/in/djoko-christian' },
  { name: 'Abuambou Evodia', role: { en: 'Project coordinator', fr: 'Coordinatrice de projet' } as L, image: '/about/team-2026/abuambou-evodia.webp', linkedin: 'https://www.linkedin.com/in/abuambou-evodia-ruth-6b1b51270' },
  { name: 'Essi Junior', role: { en: 'UI/UX and graphic designer', fr: 'Designer UI/UX et graphiste' } as L, image: '/about/team-2026/essi-junior.webp', linkedin: 'https://www.linkedin.com/in/essijunior/' },
  { name: 'Patrick Muluh', role: { en: 'Lead of Canonical User Group Cameroon', fr: 'Responsable du Canonical User Group Cameroon' } as L, image: '/about/team-2026/patrick-muluh.webp', linkedin: 'https://www.linkedin.com/in/imajin14' },
  { name: 'Emy Njong', role: { en: 'Organizer', fr: 'Organisatrice' } as L, image: '/about/team-2026/emy-njong.webp', linkedin: 'https://www.linkedin.com/in/njong-emy' },
];

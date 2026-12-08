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

/**
 * The recap, day by day: four pictures taken that day (the first one leads), and a short account
 * that only says what the 2026 schedule and the photos show. `id` matches a day in schedule2026.
 */
export type RecapDay = { id: string; title: L; text: L; photos: Photo[] };

export const RECAP_DAYS: RecapDay[] = [
  {
    id: 'day-1',
    title: { en: 'Doors open in Yaoundé', fr: 'Les portes s’ouvrent à Yaoundé' },
    text: {
      en: 'Registration and coffee from 8:30, an opening in English and French, then Sarah Abderemane’s keynote. After that, talks ran in three rooms until a workshop on burnout, community games and a social hour closed the day.',
      fr: 'Inscription et café dès 8 h 30, une ouverture en anglais et en français, puis la keynote de Sarah Abderemane. Ensuite, les conférences se sont enchaînées dans trois salles, avant un atelier sur le burn-out, des jeux communautaires et un moment d’échange pour finir la journée.',
    },
    photos: [
      p('day1-04', 'A full hall seen from the back, watching a talk projected on the screen', { en: 'The main hall, day 1', fr: 'La grande salle, jour 1' }),
      p('day1-03', 'Attendees with badges gathering outside Girafe Hôtel before the doors open', { en: 'Arriving at Girafe Hôtel', fr: 'L’arrivée au Girafe Hôtel' }),
      p('day1-06', 'Audience members raising their hands during a session', { en: 'Questions from the floor', fr: 'Questions du public' }),
      p('day1-07', 'Five attendees dancing in front of the PyCon and UbuCon Cameroon backdrop', { en: 'Social hour', fr: 'Le moment d’échange' }),
    ],
  },
  {
    id: 'day-2',
    title: { en: 'Laptops open: UbuCon Cameroon Day', fr: 'Ordinateurs ouverts : la journée UbuCon Cameroon' },
    text: {
      en: 'The second day belonged to UbuCon Cameroon and to hands-on work. Adonis Simo’s keynote opened it, then the hall turned into one long workshop: open source, Django with Valkey, two-factor authentication, careers and documentation.',
      fr: 'La deuxième journée était celle d’UbuCon Cameroon et de la pratique. La keynote d’Adonis Simo l’a ouverte, puis la salle est devenue un long atelier : open source, Django avec Valkey, authentification à deux facteurs, carrières et documentation.',
    },
    photos: [
      p('day2-02', 'A wide hall of attendees working on laptops at round tables', { en: 'Workshop hall, day 2', fr: 'Salle des ateliers, jour 2' }),
      p('day2-06', 'Attendees at a round table with sticker-covered laptops, working together', { en: 'Hands-on workshop', fr: 'Atelier pratique' }),
      p('day2-09', 'Two attendees clapping at their table during a workshop', { en: 'A good answer', fr: 'Une bonne réponse' }),
      p('day2-08', 'A volunteer holding up a PyCon and UbuCon Cameroon hoodie on stage', { en: 'Conference hoodie', fr: 'Le sweat de la conférence' }),
    ],
  },
  {
    id: 'day-3',
    title: { en: 'A panel, lightning talks and a loud goodbye', fr: 'Un panel, des lightning talks et un au revoir bruyant' },
    text: {
      en: 'Veliswa Boya opened the last day on AI and the human in the loop. Talks ran in three rooms, a panel took on tech jobs and AI, the floor opened for lightning talks, and the closing ceremony ended with awards, photos and a live graffiti canvas.',
      fr: 'Veliswa Boya a ouvert la dernière journée sur l’IA et l’humain dans la boucle. Les conférences ont occupé trois salles, un panel a abordé les métiers de la tech et l’IA, la scène s’est ouverte aux lightning talks, et la cérémonie de clôture s’est terminée avec des prix, des photos et une toile de graffiti réalisée en direct.',
    },
    photos: [
      p('day3-03', 'Five panellists seated on stage during the panel on tech jobs and AI', { en: 'Panel on tech jobs and AI', fr: 'Panel sur les métiers de la tech et l’IA' }),
      p('day3-05', 'A live graffiti canvas reading PyCon UbuCon Cameroon held up on stage', { en: 'Live graffiti', fr: 'Graffiti en direct' }),
      p('day3-08', 'An attendee standing with a microphone to ask a question', { en: 'A question from the room', fr: 'Une question de la salle' }),
      p('day3-04', 'Four dancers performing on stage in white shirts and red scarves', { en: 'Dance at the closing', fr: 'Danse à la clôture' }),
    ],
  },
];

/** Moments between the sessions, for the recap gallery. None of these repeats a day picture. */
export const RECAP_MOMENTS: Photo[] = [
  PHOTOS.hall,
  p('day2-01', 'A group of attendees posing and cheering in front of the conference backdrop', { en: 'Group photo, day 2', fr: 'Photo de groupe, jour 2' }),
  PHOTOS.friends,
  PHOTOS.lunch,
  PHOTOS.notes,
  p('day3-09', 'An attendee making peace signs with both arms raised', { en: 'Last day energy', fr: 'L’énergie du dernier jour' }),
];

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

/** The community partners shown on the About page, in this order. `ubuntu` draws the Ubuntu Cameroon mark
 * (components/UbuntuMark), which follows the light and dark themes. */
export const PARTNERS_2026: { name: string; logo: string; url: string; ubuntu?: boolean }[] = [
  { name: 'Python Cameroon', logo: '/partners/python-cameroon.webp', url: 'https://pythoncameroon.org/' },
  { name: 'Ubuntu Cameroon', logo: '/ubuntu-cameroon/symbol-orange.svg', url: 'https://github.com/Ubuntu-Cameroon', ubuntu: true },
  { name: 'Reckot', logo: '/partners/reckot.webp', url: 'https://reckot.com/' },
  { name: 'Onyani', logo: '/partners/onyani.webp', url: 'https://onyani.com/' },
  // Hidden for now: the team will decide whether these return. Their logos stay in public/partners/.
  // { name: 'Django Cameroon', logo: '/partners/django-cameroon.webp', url: 'https://djangocameroon.org/' },
  // { name: 'AWS User Group Douala', logo: '/partners/aws-user-group-douala.webp', url: 'https://dla.awscmr.com/' },
  // { name: 'Angular Cameroon', logo: '/partners/angular-cameroon.webp', url: 'https://ngcameroon.org/' },
  // { name: 'GDG Yaoundé', logo: '/partners/gdg-yaounde.webp', url: 'https://gdg.community.dev/gdg-yaounde' },
  // { name: 'Microsoft User Group Cameroon', logo: '/partners/microsoft-user-group-cameroon.webp', url: 'https://t.me/+uOFiAi93Sr42Nzhk' },
];

// The organisers shown on the About page. Portraits are from the official PyCon Cameroon 2026 About page.
// More people are added as they join.
export const TEAM = [
  { name: 'Steve Yonkeu', role: { en: 'Lead, Python Cameroon', fr: 'Responsable de Python Cameroon' } as L, image: '/about/team-2026/steve-yonkeu.webp', linkedin: 'https://www.linkedin.com/in/yokwejuste' },
  { name: 'Edmond Makolle', role: { en: 'Co-lead, Python Cameroon', fr: 'Co-responsable de Python Cameroon' } as L, image: '/about/team-2026/edmond-makolle.webp', linkedin: 'https://www.linkedin.com/in/edmondmakolle' },
  { name: 'Patrick Muluh', role: { en: 'Lead, Canonical User Group Cameroon', fr: 'Responsable du Canonical User Group Cameroon' } as L, image: '/about/team-2026/patrick-muluh.webp', linkedin: 'https://www.linkedin.com/in/imajin14' },
  { name: 'Emy Njong', role: { en: 'Co-lead, Canonical User Group Cameroon', fr: 'Co-responsable du Canonical User Group Cameroon' } as L, image: '/about/team-2026/emy-njong.webp', linkedin: 'https://www.linkedin.com/in/njong-emy' },
  { name: 'Ange Demanou', role: { en: 'Organiser, Python Cameroon', fr: 'Organisation, Python Cameroon' } as L, image: '/about/team-2026/ange-demanou.webp', linkedin: 'https://www.linkedin.com/in/ange-demanou-367466340' },
  // Not shown for now; more organisers will be added with time.
  // { name: 'Djoko Christian', role: { en: 'Open source coordinator', fr: 'Coordinateur open source' } as L, image: '/about/team-2026/djoko-christian.webp', linkedin: 'https://www.linkedin.com/in/djoko-christian' },
  // { name: 'Abuambou Evodia', role: { en: 'Project coordinator', fr: 'Coordinatrice de projet' } as L, image: '/about/team-2026/abuambou-evodia.webp', linkedin: 'https://www.linkedin.com/in/abuambou-evodia-ruth-6b1b51270' },
  // { name: 'Essi Junior', role: { en: 'UI/UX and graphic designer', fr: 'Designer UI/UX et graphiste' } as L, image: '/about/team-2026/essi-junior.webp', linkedin: 'https://www.linkedin.com/in/essijunior/' },
];

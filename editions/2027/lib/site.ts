/**
 * Everything that changes as the 2027 edition takes shape lives here.
 * When the dates, venue, call for proposals or tickets are confirmed, edit this file only.
 */

export const SITE = {
  name: 'PyCon Cameroon',
  year: 2027,
  city: 'Douala',
  region: 'Littoral Region',
  country: 'Cameroon',
  url: 'https://cm.pycon.org/2027',
  /** Null until confirmed. When set, start/end should be ISO 8601 date or date-time values. */
  dates: { start: '2027-08-26', end: '2027-08-28', label: { en: '26–28 August 2027', fr: '26–28 août 2027' }, short: { en: '26–28 Aug.', fr: '26–28 août' } } as null | { start: string; end: string; label: { en: string; fr: string }; short: { en: string; fr: string } },
  venue: null as null | { name: string; address: string; mapsUrl: string },
  languages: 'English and French',
  email: 'organizers@pythoncameroon.org',
  timezone: 'Africa/Douala',
} as const;

/** Where each part of the cycle stands. Flip these as the year goes on. */
export const STATUS = {
  cfp: 'soon' as 'soon' | 'open' | 'closed',
  tickets: 'soon' as 'soon' | 'on-sale' | 'sold-out',
  financialAid: 'soon' as 'soon' | 'open' | 'closed',
  schedule: 'soon' as 'soon' | 'published',
};

export const LINKS = {
  past2026: 'https://cm.pycon.org/2026/en/',
  /** UbuCon Cameroon's own site for the 2026 edition (temporary Vercel host until ubuntu-cm.org DNS is live). */
  ubucon2026: 'https://ubucon-cameroon-2026.vercel.app/en/',
  report2026: 'https://cm.pycon.org/2026/en/report',
  reportPdfEn: 'https://cm.pycon.org/2026/reports/pycon-cameroon-2026-report-en.pdf',
  reportPdfFr: 'https://cm.pycon.org/2026/reports/pycon-cameroon-2026-report-fr.pdf',
  agenda2026: 'https://cm.pycon.org/2026/en/agenda',
  codeOfConduct: '/code-of-conduct',
  evisa: 'https://www.evisacam.cm',
  psf: 'https://www.python.org/psf-landing/',
  /** The sponsorship form the "Choose this pack" buttons open. */
  sponsorForm: 'https://ly.reckot.com/sponsorus-pycm',
  mail: (subject: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`,
};

/** Ubuntu Cameroon's own channels, shown on the UbuCon page. */
export const UBUNTU_CM_SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ubuntu-cameroon/' },
  { label: 'WhatsApp', href: 'https://chat.whatsapp.com/CUhD5QepU3WCj5RjbxbhiM' },
  { label: 'Ubuntu Discourse', href: 'https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424' },
  { label: 'GitHub', href: 'https://github.com/Ubuntu-Cameroon' },
];

export const SOCIAL = [
  { label: 'WhatsApp community', short: 'WhatsApp', href: 'https://chat.whatsapp.com/Ckc80ophGEH0NJFmZAzDMr' },
  { label: 'Discord server', short: 'Discord', href: 'https://discord.gg/mC5zzqGmQ5' },
  { label: 'LinkedIn', short: 'LinkedIn', href: 'https://linkedin.com/company/PythonCameroon' },
  { label: 'YouTube', short: 'YouTube', href: 'https://www.youtube.com/@PythonCameroon' },
  { label: 'X (Twitter)', short: 'X', href: 'https://x.com/PythonCameroon' },
  { label: 'GitHub', short: 'GitHub', href: 'https://github.com/PythonCameroon' },
];

export const NAV = [
  { label: 'About', href: '/about' },
  { label: 'Speakers', href: '/speakers' },
  { label: 'Sponsors', href: '/sponsors' },
  { label: 'Attend', href: '/attend' },
  { label: 'Venue', href: '/venue' },
  { label: 'UbuCon', href: '/ubucon' },
];

/** Subject of the email that the “get updates” buttons open to the organisers. */
export const UPDATES_SUBJECT = `Keep me updated on ${SITE.name} ${SITE.year}`;

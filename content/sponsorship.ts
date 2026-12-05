/**
 * The sponsor offer, in the lane the first edition set: a tier with set benefits (the traditional route),
 * or a sponsorship shaped around what the sponsor wants to achieve (the personalized route).
 *
 * Tier names and benefits are the ones published for PyCon Cameroon 2026, in both languages.
 * Prices are left out on purpose: the 2027 amounts are not confirmed, so the page sends people to the organisers.
 */

import type { L } from '../components/T';

export type SponsorTier = { name: L; benefits: L[] };

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    name: { en: 'Diamond', fr: 'Diamant' },
    benefits: [
      { en: 'Premium booth placement', fr: 'Emplacement de stand premium' },
      { en: 'Keynote speaking opportunity', fr: 'Prise de parole en plénière' },
      { en: '2 speaking slots', fr: '2 créneaux d’intervention' },
      { en: '10 conference tickets', fr: '10 billets de conférence' },
      { en: 'Large branding on signage and materials', fr: 'Grande visibilité de marque sur la signalétique et les supports' },
      { en: 'Top-tier logo placement on the website', fr: 'Logo en première position sur le site web' },
      { en: 'Dedicated sponsor page on the website', fr: 'Page sponsor dédiée sur le site web' },
      { en: 'Mention in all press releases', fr: 'Mention dans tous les communiqués de presse' },
    ],
  },
  {
    name: { en: 'Gold', fr: 'Or' },
    benefits: [
      { en: 'Exhibition booth', fr: 'Stand d’exposition' },
      { en: '1 speaking slot', fr: '1 créneau d’intervention' },
      { en: '5 conference tickets', fr: '5 billets de conférence' },
      { en: 'Medium branding on signage and materials', fr: 'Visibilité de marque intermédiaire sur la signalétique et les supports' },
      { en: 'Tier 2 logo placement on the website', fr: 'Logo en deuxième position sur le site web' },
      { en: 'Mention in press releases', fr: 'Mention dans les communiqués de presse' },
    ],
  },
  {
    name: { en: 'Silver', fr: 'Argent' },
    benefits: [
      { en: '1 speaking slot', fr: '1 créneau d’intervention' },
      { en: '3 conference tickets', fr: '3 billets de conférence' },
      { en: 'Tier 3 logo placement on the website', fr: 'Logo en troisième position sur le site web' },
    ],
  },
  {
    name: { en: 'Bronze', fr: 'Bronze' },
    benefits: [
      { en: '1 speaking slot', fr: '1 créneau d’intervention' },
      { en: '1 conference ticket', fr: '1 billet de conférence' },
      { en: 'Company logo on the website', fr: 'Logo de l’entreprise sur le site web' },
      { en: 'Branding on select materials', fr: 'Présence de la marque sur certains supports' },
    ],
  },
  {
    name: { en: 'Community', fr: 'Communauté' },
    benefits: [
      { en: '1 conference ticket', fr: '1 billet de conférence' },
      { en: 'Company logo on the website', fr: 'Logo de l’entreprise sur le site web' },
      { en: 'Branding on select materials', fr: 'Présence de la marque sur certains supports' },
    ],
  },
];

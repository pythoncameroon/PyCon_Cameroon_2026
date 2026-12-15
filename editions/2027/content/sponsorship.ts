/**
 * The 2027 sponsorship packs, from the organisers' sponsorship deck: six packs, each with a price in
 * USD (international sponsors) and in FCFA/XAF (local sponsors), a tagline and its benefits.
 */

import type { L } from '../components/T';

export type PackId = 'diamond' | 'platinum' | 'gold' | 'silver' | 'bronze' | 'community';

export type SponsorPack = {
  id: PackId;
  name: L;
  /** The short label shown next to the name. */
  kicker: L;
  tagline: L;
  /** Price in US dollars (international sponsors). */
  usd: number;
  /** Price in FCFA / XAF (sponsors based in Cameroon). */
  xaf: number;
  benefits: L[];
};

export const SPONSOR_PACKS: SponsorPack[] = [
  {
    id: 'diamond',
    name: { en: 'Diamond', fr: 'Diamant' },
    kicker: { en: 'The most exclusive', fr: 'Le plus exclusif' },
    tagline: { en: 'Your brand at the heart of the event.', fr: 'Votre marque au cœur de l’événement.' },
    usd: 8500,
    xaf: 2000000,
    benefits: [
      { en: 'Logo on T-shirts, badges and stage', fr: 'Logo sur t-shirts, badges, scène' },
      { en: 'Logo on the livestream', fr: 'Logo sur le livestream' },
      { en: '2 roll-up banners', fr: '2 kakémonos' },
      { en: '3 dedicated posts on our social networks', fr: '3 posts dédiés sur nos réseaux' },
      { en: 'Article in the newsletter', fr: 'Article dans la newsletter' },
      { en: 'Networking evening in your name', fr: 'Soirée réseau à votre nom' },
      { en: 'Detailed post-event report', fr: 'Rapport détaillé post-événement' },
      { en: 'Premium booth', fr: 'Stand premium' },
      { en: '20-minute keynote', fr: 'Keynote de 20 min' },
      { en: 'Sponsored workshop', fr: 'Atelier sponsorisé' },
      { en: 'Job fair and full CV database', fr: 'Job fair et CVthèque complète' },
      { en: '10 conference passes', fr: '10 pass conférence' },
      { en: 'Goodies in the attendee kit', fr: 'Goodies dans le kit participant' },
    ],
  },
  {
    id: 'platinum',
    name: { en: 'Platinum', fr: 'Platine' },
    kicker: { en: 'Two conferences', fr: 'Deux conférences' },
    tagline: { en: 'A strong presence across both conferences.', fr: 'Une présence forte sur les deux conférences.' },
    usd: 5000,
    xaf: 1000000,
    benefits: [
      { en: 'Logo on T-shirts, badges and stage', fr: 'Logo sur t-shirts, badges, scène' },
      { en: 'Logo on the livestream', fr: 'Logo sur le livestream' },
      { en: '1 roll-up banner', fr: '1 kakémono' },
      { en: '2 dedicated posts on our social networks', fr: '2 posts dédiés sur nos réseaux' },
      { en: 'Mention in the newsletter', fr: 'Mention dans la newsletter' },
      { en: 'UbuCon day in your name', fr: 'Journée UbuCon à votre nom' },
      { en: 'Detailed post-event report', fr: 'Rapport détaillé post-événement' },
      { en: 'Standard booth', fr: 'Stand standard' },
      { en: '15-minute talk', fr: 'Talk de 15 min' },
      { en: 'Sponsored workshop', fr: 'Atelier sponsorisé' },
      { en: 'Job fair and full CV database', fr: 'Job fair et CVthèque complète' },
      { en: '6 conference passes', fr: '6 pass conférence' },
      { en: 'Goodies in the attendee kit', fr: 'Goodies dans le kit participant' },
    ],
  },
  {
    id: 'gold',
    name: { en: 'Gold', fr: 'Or' },
    kicker: { en: 'Visibility and hiring', fr: 'Visibilité et recrutement' },
    tagline: { en: 'Visibility and hiring, without compromise.', fr: 'Visibilité et recrutement, sans compromis.' },
    usd: 3500,
    xaf: 500000,
    benefits: [
      { en: 'Logo on T-shirts and badges', fr: 'Logo sur t-shirts et badges' },
      { en: '1 roll-up banner', fr: '1 kakémono' },
      { en: '1 dedicated post on our social networks', fr: '1 post dédié sur nos réseaux' },
      { en: 'Mention in the newsletter', fr: 'Mention dans la newsletter' },
      { en: 'Standard post-event report', fr: 'Rapport post-événement standard' },
      { en: 'Standard booth', fr: 'Stand standard' },
      { en: '5-minute lightning talk', fr: 'Lightning talk de 5 min' },
      { en: 'Job fair and partial CV database', fr: 'Job fair et CVthèque partielle' },
      { en: '4 conference passes', fr: '4 pass conférence' },
      { en: 'Goodies in the attendee kit', fr: 'Goodies dans le kit participant' },
    ],
  },
  {
    id: 'silver',
    name: { en: 'Silver', fr: 'Argent' },
    kicker: { en: 'Community support', fr: 'Soutien à la communauté' },
    tagline: { en: 'Support the community and meet it.', fr: 'Soutenez et rencontrez la communauté.' },
    usd: 2000,
    xaf: 250000,
    benefits: [
      { en: 'Logo on the website and materials', fr: 'Logo sur le site et les supports' },
      { en: 'Group posts on our social networks', fr: 'Posts groupés sur nos réseaux' },
      { en: 'Logo in the newsletter', fr: 'Logo dans la newsletter' },
      { en: 'Standard post-event report', fr: 'Rapport post-événement standard' },
      { en: 'Shared table in the exhibition area', fr: 'Table partagée dans l’espace expo' },
      { en: '2 conference passes', fr: '2 pass conférence' },
      { en: 'Goodies in the attendee kit', fr: 'Goodies dans le kit participant' },
    ],
  },
  {
    id: 'bronze',
    name: { en: 'Bronze', fr: 'Bronze' },
    kicker: { en: 'Ideal for startups', fr: 'Idéal pour les startups' },
    tagline: { en: 'The ideal first step for startups.', fr: 'Le premier pas idéal pour les startups.' },
    usd: 1000,
    xaf: 100000,
    benefits: [
      { en: 'Logo on the website and materials', fr: 'Logo sur le site et les supports' },
      { en: 'Group posts on our social networks', fr: 'Posts groupés sur nos réseaux' },
      { en: 'Logo in the newsletter', fr: 'Logo dans la newsletter' },
      { en: '1 conference pass', fr: '1 pass conférence' },
      { en: 'Standard post-event report', fr: 'Rapport post-événement standard' },
    ],
  },
  {
    id: 'community',
    name: { en: 'Community', fr: 'Community' },
    kicker: { en: 'Associations and small structures', fr: 'Associations et petites structures' },
    tagline: { en: 'A first show of support, within everyone’s reach.', fr: 'Un premier soutien, à la portée de tous.' },
    usd: 500,
    xaf: 50000,
    benefits: [
      { en: 'Logo on the website', fr: 'Logo sur le site web' },
      { en: 'Name on some printed materials', fr: 'Nom sur certains supports imprimés' },
      { en: 'Thanks in a group post', fr: 'Remerciement dans un post groupé' },
      { en: '1 conference pass', fr: '1 pass conférence' },
      { en: 'Post-event report', fr: 'Rapport post-événement' },
    ],
  },
];

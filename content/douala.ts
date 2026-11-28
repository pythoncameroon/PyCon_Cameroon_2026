/** Douala: the host city of PyCon Cameroon 2027. Facts checked against public sources (Nov 2026). */

import type { L } from '../components/T';

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const CITY_FACTS: { value: L; label: L }[] = [
  {
    value: { en: '75–85%', fr: '75–85 %' },
    label: { en: 'of Cameroon’s trade goes through the Port of Douala', fr: 'du commerce du Cameroun passe par le port de Douala' },
  },
  {
    value: { en: '1,830 m', fr: '1 830 m' },
    label: { en: 'the first Wouri bridge, opened in 1955', fr: 'le premier pont sur le Wouri, ouvert en 1955' },
  },
  {
    value: { en: '~3.8 M', fr: '~3,8 M' },
    label: { en: 'people in the city, the country’s largest', fr: 'd’habitants dans la ville, la plus grande du pays' },
  },
  {
    value: { en: 'DLA', fr: 'DLA' },
    label: { en: 'Douala International Airport, Cameroon’s main hub', fr: 'l’aéroport international de Douala, la principale plateforme du Cameroun' },
  },
];

export const SIGHTS: { name: L; area: L; body: L; maps: string }[] = [
  {
    name: { en: 'La Nouvelle Liberté', fr: 'La Nouvelle Liberté' },
    area: { en: 'Deïdo roundabout', fr: 'Rond-point Deïdo' },
    body: {
      en: 'Joseph-Francis Sumégné’s 12-metre figure, built from scrap metal in 1996. Locals call it the “Njo Njo of Deïdo”. It is the figure in our logo.',
      fr: 'La statue de 12 mètres de Joseph-Francis Sumégné, construite en 1996 avec du métal de récupération. Les habitants l’appellent le « Njo Njo de Deïdo ». C’est la silhouette de notre logo.',
    },
    maps: maps('La Nouvelle Liberté, Rond-point Deïdo, Douala'),
  },
  {
    name: { en: 'La Pagode', fr: 'La Pagode' },
    area: { en: 'Bonanjo', fr: 'Bonanjo' },
    body: {
      en: 'The palace of the Bell kings, finished in 1905 for King Auguste Manga Ndumbe Bell. Still Bell family property; admire it from the street.',
      fr: 'Le palais des rois Bell, achevé en 1905 pour le roi Auguste Manga Ndumbe Bell. Il appartient toujours à la famille Bell : admire-le depuis la rue.',
    },
    maps: maps('La Pagode, Bonanjo, Douala'),
  },
  {
    name: { en: 'Cathédrale Saints-Pierre-et-Paul', fr: 'Cathédrale Saints-Pierre-et-Paul' },
    area: { en: 'Akwa', fr: 'Akwa' },
    body: {
      en: 'Twin towers over Akwa since 1936. Quiet inside, a good break from the traffic outside.',
      fr: 'Ses tours jumelles dominent Akwa depuis 1936. Calme à l’intérieur, une bonne pause loin de la circulation.',
    },
    maps: maps('Cathédrale Saints-Pierre-et-Paul, Douala'),
  },
  {
    name: { en: 'The Wouri waterfront', fr: 'Les berges du Wouri' },
    area: { en: 'Bonanjo · Bonabéri', fr: 'Bonanjo · Bonabéri' },
    body: {
      en: 'The estuary that gave Cameroon its name: Portuguese sailors called it Rio dos Camarões, the river of shrimp. Two bridges cross it to Bonabéri.',
      fr: 'L’estuaire qui a donné son nom au Cameroun : les marins portugais l’appelaient Rio dos Camarões, la rivière des crevettes. Deux ponts le traversent jusqu’à Bonabéri.',
    },
    maps: maps('Pont sur le Wouri, Douala'),
  },
  {
    name: { en: 'doual’art', fr: 'doual’art' },
    area: { en: 'Bonanjo', fr: 'Bonanjo' },
    body: {
      en: 'Contemporary art centre founded in 1991. Its Salon Urbain de Douala placed public art across the city, including La Nouvelle Liberté.',
      fr: 'Centre d’art contemporain fondé en 1991. Son Salon Urbain de Douala a installé de l’art public dans toute la ville, dont La Nouvelle Liberté.',
    },
    maps: maps("doual'art, Bonanjo, Douala"),
  },
  {
    name: { en: 'Marché des Fleurs', fr: 'Marché des Fleurs' },
    area: { en: 'Douala', fr: 'Douala' },
    body: {
      en: 'Crafts, carvings, fabric and flowers. Bargaining is expected; go with a local if it is your first time.',
      fr: 'Artisanat, sculptures, tissus et fleurs. Le marchandage est de mise ; va-y avec quelqu’un du coin si c’est ta première fois.',
    },
    maps: maps('Marché des Fleurs, Douala'),
  },
];

export const DAY_TRIPS: { name: string; distance: L; body: L }[] = [
  {
    name: 'Limbe',
    distance: { en: 'about 1 h 30 by road', fr: 'environ 1 h 30 par la route' },
    body: {
      en: 'Black-sand beaches below Mount Cameroon, a botanic garden from 1892 and a wildlife centre.',
      fr: 'Des plages de sable noir au pied du mont Cameroun, un jardin botanique de 1892 et un centre de faune sauvage.',
    },
  },
  {
    name: 'Buea',
    distance: { en: 'about 1 h 30 by road', fr: 'environ 1 h 30 par la route' },
    body: {
      en: 'On the slopes of Mount Cameroon, West Africa’s highest peak. Cooler air and a busy tech scene.',
      fr: 'Sur les pentes du mont Cameroun, le plus haut sommet d’Afrique de l’Ouest. Un air plus frais et une scène tech animée.',
    },
  },
  {
    name: 'Kribi',
    distance: { en: 'about 3 h by road', fr: 'environ 3 h par la route' },
    body: {
      en: 'Beaches on the Atlantic and the Lobé Falls, where a river drops straight into the sea.',
      fr: 'Des plages sur l’Atlantique et les chutes de la Lobé, où une rivière se jette directement dans la mer.',
    },
  },
];

/** Monthly rainfall, mm, 1991–2020 normals (Wikipedia, Douala climate table). */
export const RAINFALL: { m: L; mm: number }[] = [
  { m: { en: 'Jan', fr: 'janv.' }, mm: 35.6 },
  { m: { en: 'Feb', fr: 'févr.' }, mm: 55.9 },
  { m: { en: 'Mar', fr: 'mars' }, mm: 154.9 },
  { m: { en: 'Apr', fr: 'avr.' }, mm: 238.8 },
  { m: { en: 'May', fr: 'mai' }, mm: 274.3 },
  { m: { en: 'Jun', fr: 'juin' }, mm: 355.6 },
  { m: { en: 'Jul', fr: 'juil.' }, mm: 680.7 },
  { m: { en: 'Aug', fr: 'août' }, mm: 690.9 },
  { m: { en: 'Sep', fr: 'sept.' }, mm: 558.8 },
  { m: { en: 'Oct', fr: 'oct.' }, mm: 403.9 },
  { m: { en: 'Nov', fr: 'nov.' }, mm: 124.5 },
  { m: { en: 'Dec', fr: 'déc.' }, mm: 30.5 },
];

export const GETTING_THERE: { title: L; body: L }[] = [
  {
    title: { en: 'By air', fr: 'En avion' },
    body: {
      en: 'Douala International Airport (DLA) is Cameroon’s main international hub, in the east of the city. Akwa and Bonanjo are 8–10 km away: 15–20 minutes without traffic, much longer in the evening rush or in heavy rain.',
      fr: 'L’aéroport international de Douala (DLA) est la principale plateforme internationale du Cameroun, à l’est de la ville. Akwa et Bonanjo sont à 8–10 km : 15–20 minutes sans embouteillages, bien plus à l’heure de pointe du soir ou sous une forte pluie.',
    },
  },
  {
    title: { en: 'From the airport', fr: 'Depuis l’aéroport' },
    body: {
      en: 'Agree the fare before you get in. A taxi to Akwa or Bonanjo has typically cost 5,000–8,000 XAF. Many hotels run airport shuttles; ask when you book.',
      fr: 'Mets-toi d’accord sur le prix avant de monter. Un taxi pour Akwa ou Bonanjo a généralement coûté 5 000–8 000 XAF. De nombreux hôtels proposent une navette aéroport ; renseigne-toi en réservant.',
    },
  },
  {
    title: { en: 'By road', fr: 'Par la route' },
    body: {
      en: 'Douala is about 210 km from Yaoundé. Coaches run all day between the two cities; allow four hours or more.',
      fr: 'Douala est à environ 210 km de Yaoundé. Des cars circulent toute la journée entre les deux villes ; compte quatre heures ou plus.',
    },
  },
  {
    title: { en: 'Around town', fr: 'En ville' },
    body: {
      en: 'Yellow taxis are everywhere. A “dépôt” is a private ride at a set price; a “course” is negotiated. Ride-hailing apps also work in Douala. Moto-taxis (bensikin) are banned in Bonanjo.',
      fr: 'Les taxis jaunes sont partout. Un « dépôt » est une course privée à prix fixe ; une « course » se négocie. Les applis de VTC fonctionnent aussi à Douala. Les moto-taxis (bensikin) sont interdits à Bonanjo.',
    },
  },
];

export const HOTELS: { name: string; area: string; note: L }[] = [
  { name: 'Hotel Sawa', area: 'Bonanjo', note: { en: 'Waterfront, historic quarter', fr: 'Bord de l’eau, quartier historique' } },
  { name: 'Hotel Akwa Palace', area: 'Akwa', note: { en: 'Business district, since 1951', fr: 'Quartier d’affaires, depuis 1951' } },
  { name: 'Hotel La Falaise', area: 'Bonapriso', note: { en: 'Residential, quieter', fr: 'Résidentiel, plus calme' } },
  { name: 'ONOMO Hotel Douala', area: 'Bonanjo', note: { en: 'Airport shuttle', fr: 'Navette aéroport' } },
  { name: 'Ibis Douala', area: 'Bonanjo', note: { en: 'Budget option', fr: 'Option économique' } },
];

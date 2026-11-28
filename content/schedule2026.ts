/*
 * The conference programme, day by day. Durations are worked out from the times, never
 * typed in. Parallel sessions share a slot; the day tabs use the dates below.
 */

export type Kind = 'keynote' | 'talk' | 'workshop' | 'panel' | 'lightning';
export type Room = 'Ndolè' | 'Koki' | 'Eru';

export type Session = {
  kind: Kind;
  title: string;
  description?: string;
  /** French for `description`; other fields stay as typed (titles and names are not translated). */
  descriptionFr?: string;
  start?: string;
  end?: string;
  speaker?: string;
  speakers?: string[];
  room?: Room;
  topic?: string;
  topicFr?: string;
  lang: string;
};

export type Slot =
  | { type: 'break'; start: string; end?: string; label: string; labelFr?: string }
  | { type: 'sessions'; start?: string; sessions: Session[] };

export type Day = {
  id: string;
  label: string;
  labelFr?: string;
  date: string;
  subtitle?: string;
  subtitleFr?: string;
  complete: boolean;
  slots: Slot[];
};

export const DAYS: Day[] = [
  {
    id: 'day-1',
    label: 'Day 1',
    labelFr: 'Jour 1',
    date: 'Thursday, September 17, 2026',
    complete: true,
    slots: [
      { type: 'break', start: '08:30', end: '09:00', label: 'Registration & welcome coffee', labelFr: 'Inscription et café de bienvenue' },
      {
        type: 'sessions',
        start: '09:00',
        sessions: [{ kind: 'keynote', title: 'Opening ceremony', description: 'A short welcome to open the conference in English and French.', descriptionFr: 'Un court mot de bienvenue pour ouvrir la conférence, en anglais et en français.', start: '09:00', end: '09:10', room: 'Ndolè', lang: 'EN / FR' }],
      },
      {
        type: 'sessions',
        start: '09:15',
        sessions: [
          { kind: 'keynote', title: 'La Tech, je t’aime, moi non plus', description: 'A keynote reflecting on our complicated relationship with technology.', descriptionFr: 'Une keynote sur notre relation compliquée avec la technologie.', start: '09:15', end: '10:00', speaker: 'Sarah Abderemane', room: 'Ndolè', lang: 'FR' },
        ],
      },
      { type: 'break', start: '10:00', end: '11:10', label: 'Coffee break', labelFr: 'Pause café' },
      {
        type: 'sessions',
        start: '11:10',
        sessions: [
          { kind: 'talk', title: 'Python, Dart and Flutter: Native Performance with FFI', description: 'Explore how Dart and Python can work together through Flutter’s Foreign Function Interface.', descriptionFr: 'Découvre comment Dart et Python peuvent travailler ensemble grâce à la Foreign Function Interface de Flutter.', start: '11:10', end: '11:45', speaker: 'Yunwen Eric', room: 'Koki', topic: 'Web / Security', topicFr: 'Web / Sécurité', lang: 'EN' },
          { kind: 'talk', title: 'Open Source Impact: How Python Communities Solve Real Problems', description: 'Examples of Python communities using open source to address practical problems.', descriptionFr: 'Des exemples de communautés Python qui s’appuient sur l’open source pour résoudre des problèmes concrets.', start: '11:10', end: '11:45', speaker: 'Johnpaul Hampo', room: 'Eru', topic: 'Community / Open Source', topicFr: 'Communauté / Open source', lang: 'EN' },
          { kind: 'talk', title: 'Architecture microservices avec Django, FastAPI, RabbitMQ', description: 'A look at building a microservices architecture with Django, FastAPI and RabbitMQ.', descriptionFr: 'Un regard sur la construction d’une architecture microservices avec Django, FastAPI et RabbitMQ.', start: '11:10', end: '11:45', speaker: 'Adrien Sani', room: 'Ndolè', topic: 'DevOps / Cloud', topicFr: 'DevOps / Cloud', lang: 'FR' },
        ],
      },
      {
        type: 'sessions',
        start: '11:50',
        sessions: [
          { kind: 'talk', title: 'From Belief to Impact: Why Skills Alone Are Not Enough', description: 'A talk about pairing technical skills with the other factors that turn ideas into impact.', descriptionFr: 'Une conférence sur l’art d’associer les compétences techniques aux autres facteurs qui transforment les idées en impact.', start: '11:50', end: '12:25', speaker: 'Linuce Demanou', room: 'Koki', topic: 'Web / Security', topicFr: 'Web / Sécurité', lang: 'EN' },
          { kind: 'talk', title: 'Beyond Keywords: Vector Search Engine From Scratch', description: 'Build an understanding of vector search by exploring how a search engine works from scratch.', descriptionFr: 'Comprends la recherche vectorielle en explorant, à partir de zéro, le fonctionnement d’un moteur de recherche.', start: '11:50', end: '12:25', speaker: 'Lobga Julius', room: 'Eru', topic: 'AI / Data Science', topicFr: 'IA / Data science', lang: 'EN' },
          { kind: 'talk', title: 'Stop Clicking in AWS: Django + Terraform', description: 'Use Django and Terraform to manage AWS infrastructure through code.', descriptionFr: 'Utilise Django et Terraform pour gérer l’infrastructure AWS par le code.', start: '11:50', end: '12:25', speaker: 'Ndongmo Christian', room: 'Ndolè', topic: 'DevOps / Cloud', topicFr: 'DevOps / Cloud', lang: 'FR / EN' },
        ],
      },
      { type: 'break', start: '12:25', end: '13:35', label: 'Lunch break', labelFr: 'Pause déjeuner' },
      {
        type: 'sessions',
        start: '13:35',
        sessions: [
          { kind: 'talk', title: 'From WSGI to ASGI: Modernizing Django', description: 'Understand the move from WSGI to ASGI and what it enables for modern Django apps.', descriptionFr: 'Comprends le passage de WSGI à ASGI et ce qu’il permet pour les applications Django modernes.', start: '13:35', end: '14:10', speaker: 'Parkson Tano Daniel', room: 'Koki', topic: 'Web / Security', topicFr: 'Web / Sécurité', lang: 'EN' },
          { kind: 'talk', title: 'Du Notebook à la production : FastAPI + Docker', description: 'A path from notebook experiments to a deployable service using FastAPI and Docker.', descriptionFr: 'Un chemin des expériences en notebook jusqu’à un service déployable, avec FastAPI et Docker.', start: '13:35', end: '14:10', speaker: 'Tayo Tate Desmond', room: 'Eru', topic: 'AI / Data Science', topicFr: 'IA / Data science', lang: 'FR / EN' },
        ],
      },
      {
        type: 'sessions',
        start: '14:15',
        sessions: [
          { kind: 'talk', title: 'Construire son propre serveur MCP avec Python', description: 'A practical introduction to creating an MCP server with Python.', descriptionFr: 'Une introduction pratique à la création d’un serveur MCP avec Python.', start: '14:15', end: '14:50', speaker: 'Claude Ndanda', room: 'Eru', topic: 'AI / Data Science', topicFr: 'IA / Data science', lang: 'FR' },
          { kind: 'talk', title: 'AutoXAI : Diagnostic automobile intelligent avec Python', description: 'See how Python can be used to build an intelligent vehicle diagnostics system.', descriptionFr: 'Découvre comment utiliser Python pour construire un système intelligent de diagnostic automobile.', start: '14:15', end: '14:50', speaker: 'Marcela Djoukouo Talotsing', room: 'Ndolè', topic: 'IoT & Hardware', topicFr: 'IoT et matériel', lang: 'FR' },
          { kind: 'talk', title: 'Patrick’s Tips to Get a Job/Internship as a Developer', description: 'Practical advice for finding a first developer job or internship.', descriptionFr: 'Des conseils pratiques pour décrocher un premier emploi ou stage de développeur.', start: '14:15', end: '14:50', speaker: 'Patrick Nounga', room: 'Ndolè', topic: 'AI / Data Science', topicFr: 'IA / Data science', lang: 'FR / EN' },
        ],
      },
      { type: 'break', start: '14:50', end: '15:50', label: 'Coffee break', labelFr: 'Pause café' },
      {
        type: 'sessions',
        start: '15:50',
        sessions: [
          { kind: 'workshop', title: 'The Silent Bugs in Tech: Debugging Burnout & Cognitive Overload', description: 'A hands-on workshop exploring burnout and cognitive overload in tech work.', descriptionFr: 'Un atelier pratique sur le burn-out et la surcharge cognitive dans les métiers de la tech.', start: '15:50', end: '16:55', speaker: 'Sema Kumbela Fombutu', room: 'Ndolè', lang: 'EN' },
        ],
      },
      { type: 'break', start: '16:55', end: '17:15', label: 'Community games & social hour: quizzes, networking, ice-breakers', labelFr: 'Jeux communautaires et moment convivial : quiz, networking, brise-glace' },
      { type: 'break', start: '17:15', label: 'End of Day 1', labelFr: 'Fin du jour 1' },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    labelFr: 'Jour 2',
    date: 'Friday, September 18, 2026',
    subtitle: 'UbuCon Cameroon Day',
    subtitleFr: 'Journée UbuCon Cameroon',
    complete: true,
    slots: [
      { type: 'break', start: '08:30', end: '09:00', label: 'Registration & Welcome Coffee', labelFr: 'Inscription et café de bienvenue' },
      {
        type: 'sessions',
        start: '09:00',
        sessions: [{
          kind: 'keynote',
          title: 'UbuCon Cameroon Opening',
          description: 'A brief welcome to UbuCon Cameroon and an update on the Ubuntu ecosystem.', descriptionFr: 'Un bref mot de bienvenue à UbuCon Cameroon et un point sur l’écosystème Ubuntu.',
          start: '09:00',
          end: '09:15',
          topic: 'Welcome, Ubuntu ecosystem update', topicFr: 'Accueil, point sur l’écosystème Ubuntu',
          lang: 'EN / FR',
        }],
      },
      {
        type: 'sessions',
        start: '09:20',
        sessions: [{ kind: 'keynote', title: 'Building a SaaS in Africa to the World', description: 'From local idea to global customers: building and growing a SaaS product from Africa.', descriptionFr: 'De l’idée locale aux clients du monde entier : construire et développer un produit SaaS depuis l’Afrique.', start: '09:20', end: '10:05', speaker: 'Adonis Simo', room: 'Ndolè', lang: 'FR' }],
      },
      {
        type: 'sessions',
        start: '10:10',
        sessions: [{ kind: 'workshop', title: "Built by Us: A Cameroonian's Roadmap to Open Source", description: 'A practical route into open source, from choosing a project to making your first contribution.', descriptionFr: 'Un chemin concret vers l’open source, du choix d’un projet à ta première contribution.', start: '10:10', end: '11:15', speaker: 'Muluh Azinwi Success Ndahili', room: 'Ndolè', lang: 'EN' }],
      },
      {
        type: 'sessions',
        start: '11:20',
        sessions: [{ kind: 'workshop', title: 'Django + Valkey: Caching, Sessions & Real-Time the Open-Source Way', description: 'See how Valkey can power caching, sessions and real-time features in Django.', descriptionFr: 'Découvre comment Valkey peut propulser le cache, les sessions et les fonctionnalités temps réel dans Django.', start: '11:20', end: '12:30', speakers: ['Edmond Makolle', 'Steve Yonkeu'], room: 'Ndolè', lang: 'EN / FR' }],
      },
      { type: 'break', start: '12:30', end: '13:40', label: 'Lunch break', labelFr: 'Pause déjeuner' },
      {
        type: 'sessions',
        start: '13:40',
        sessions: [{ kind: 'talk', title: 'Career Success & The Next 10 Years', description: 'A look at career choices and opportunities shaping the next decade of tech.', descriptionFr: 'Un regard sur les choix de carrière et les opportunités qui façonnent la prochaine décennie de la tech.', start: '13:40', end: '14:15', speaker: 'Daniele Procida', room: 'Ndolè', lang: 'EN' }],
      },
      {
        type: 'sessions',
        start: '14:20',
        sessions: [{ kind: 'workshop', title: 'Jobs and Early-Career Success', description: 'Practical guidance for navigating the first steps of a technology career.', descriptionFr: 'Des repères pratiques pour réussir les premiers pas d’une carrière dans la tech.', start: '14:20', end: '14:55', speaker: 'Daniele Procida', room: 'Ndolè', lang: 'EN' }],
      },
      {
        type: 'sessions',
        start: '15:00',
        sessions: [{ kind: 'workshop', title: 'Beyond the Spreadsheet: Stand Out by Mastering Google Workspace AI', description: 'Explore AI features in Google Workspace for spreadsheets and everyday tasks.', descriptionFr: 'Explore les fonctionnalités d’IA de Google Workspace pour les tableurs et les tâches du quotidien.', start: '15:00', end: '16:00', speaker: 'Pedro Leão da Cruz', room: 'Ndolè', lang: 'EN' }],
      },
      { type: 'break', start: '16:00', end: '16:20', label: 'UbuCon social & community games, networking', labelFr: 'Moment convivial UbuCon et jeux communautaires, networking' },
      {
        type: 'sessions',
        start: '16:20',
        sessions: [{ kind: 'workshop', title: 'Authentification 2FA : TOTP avec Django', description: 'Implement time-based one-time passwords to strengthen account security in Django.', descriptionFr: 'Mets en place des mots de passe à usage unique basés sur le temps pour renforcer la sécurité des comptes dans Django.', start: '16:20', end: '17:15', speaker: 'Jean Marc Wogue', room: 'Ndolè', lang: 'FR' }],
      },
      {
        type: 'sessions',
        start: '17:20',
        sessions: [{ kind: 'workshop', title: 'Open Documentation Academy', description: 'Learn how to contribute to open source by improving project documentation.', descriptionFr: 'Apprends à contribuer à l’open source en améliorant la documentation des projets.', start: '17:20', end: '18:30', speaker: 'Ariane Djeupang J.', room: 'Ndolè', lang: 'FR / EN' }],
      },
      { type: 'break', start: '18:30', label: 'End of Day 2', labelFr: 'Fin du jour 2' },
    ],
  },
  {
    id: 'day-3',
    label: 'Day 3',
    labelFr: 'Jour 3',
    date: 'Saturday, September 19, 2026',
    complete: true,
    slots: [
      {
        type: 'sessions',
        start: '09:00',
        sessions: [
          { kind: 'keynote', title: "AI Can Code, But It Can't Think Like You (Yet): The Human in the Loop", description: 'Explore where AI-generated code helps, where human judgment matters, and how to keep people in the loop.', descriptionFr: 'Explore où le code généré par l’IA aide, où le jugement humain compte, et comment garder l’humain dans la boucle.', start: '09:00', end: '09:45', speaker: 'Veliswa Boya', room: 'Ndolè', lang: 'EN' },
        ],
      },
      { type: 'break', start: '09:45', end: '10:05', label: 'Coffee break', labelFr: 'Pause café' },
      {
        type: 'sessions',
        start: '10:05',
        sessions: [
          { kind: 'talk', title: 'Python in the Browser: No Install, No Barrier', description: 'Run Python in a browser to make coding easier to access, with no local setup.', descriptionFr: 'Exécute Python dans le navigateur pour rendre le code plus accessible, sans aucune installation locale.', start: '10:05', end: '10:30', speaker: 'Hypolit Zeuchieu', room: 'Koki', topic: 'Python / Security', topicFr: 'Python / Sécurité', lang: 'FR / EN' },
          { kind: 'talk', title: 'Thinking Like a Data Scientist: IBM Methodology', description: 'Apply IBM’s data science methodology to structure a project from problem to delivery.', descriptionFr: 'Applique la méthodologie data science d’IBM pour structurer un projet, du problème à la livraison.', start: '10:05', end: '10:30', speaker: 'Tayo Tate Desmond', room: 'Eru', topic: 'AI / Data Science', topicFr: 'IA / Data science', lang: 'EN' },
          { kind: 'talk', title: 'L’illusion du développeur augmenté : quand l’IA facilite le code mais exige plus d’expertise', description: 'A reflection on how AI-assisted coding can speed up development while calling for deeper expertise.', descriptionFr: 'Une réflexion sur la façon dont le code assisté par l’IA peut accélérer le développement tout en exigeant une expertise plus poussée.', start: '10:05', end: '10:30', speaker: 'Brandon Kamga', room: 'Ndolè', topic: 'Web / Community', topicFr: 'Web / Communauté', lang: 'FR' },
        ],
      },
      {
        type: 'sessions',
        start: '10:35',
        sessions: [
          { kind: 'talk', title: 'Speed Up Your Python Program With Concurrency', description: 'Compare concurrency approaches and see how they can improve Python program performance.', descriptionFr: 'Compare les approches de concurrence et découvre comment elles peuvent améliorer les performances d’un programme Python.', start: '10:35', end: '11:00', speaker: 'Yannik Kadjie', room: 'Koki', topic: 'Python / Security', topicFr: 'Python / Sécurité', lang: 'FR' },
          { kind: 'talk', title: 'Zero-Touch Dashboards: Django + Metabase per-user governance', description: 'Connect Django and Metabase to provide dashboards governed by each user’s permissions.', descriptionFr: 'Connecte Django et Metabase pour proposer des tableaux de bord régis par les permissions de chaque utilisateur.', start: '10:35', end: '11:00', speaker: 'Ariane Djeupang J.', room: 'Eru', topic: 'AI / Data Science', topicFr: 'IA / Data science', lang: 'EN / FR' },
          { kind: 'talk', title: 'Architecture à budget zéro : cloud design decisions', description: 'Explore cloud architecture decisions when designing within a zero budget.', descriptionFr: 'Explore les choix d’architecture cloud quand on conçoit avec un budget zéro.', start: '10:35', end: '11:00', speaker: 'Jerry Davis Ndjana Mengue', room: 'Ndolè', topic: 'Web / Community', topicFr: 'Web / Communauté', lang: 'FR / EN' },
        ],
      },
      {
        type: 'sessions',
        start: '11:05',
        sessions: [
          { kind: 'talk', title: 'Creative Coding with Matplotlib: Turning Data into Art', description: 'Turn datasets into visual art using Matplotlib and creative coding.', descriptionFr: 'Transforme des jeux de données en art visuel avec Matplotlib et le creative coding.', start: '11:05', end: '11:30', speaker: 'Marielle Daha', room: 'Koki', topic: 'Python / Security', topicFr: 'Python / Sécurité', lang: 'EN' },
          { kind: 'talk', title: "AI Is Not a Tool: It's a Workflow (Claude, Codex, Figma)", description: 'See how AI tools such as Claude and Codex can fit into a broader design and development workflow.', descriptionFr: 'Découvre comment des outils d’IA comme Claude et Codex peuvent s’intégrer dans un workflow plus large de design et de développement.', start: '11:05', end: '11:30', speaker: 'Emambou Ulrich', room: 'Eru', topic: 'AI / Data Science', topicFr: 'IA / Data science', lang: 'EN' },
          { kind: 'talk', title: 'Stay in Django, Go Reactive (Django Unicorn)', description: 'Build reactive interfaces in Django using Django Unicorn.', descriptionFr: 'Construis des interfaces réactives dans Django avec Django Unicorn.', start: '11:05', end: '11:30', speaker: 'Adonis Simo', room: 'Ndolè', topic: 'Web / Community', topicFr: 'Web / Communauté', lang: 'FR / EN' },
        ],
      },
      { type: 'break', start: '11:30', end: '12:40', label: 'Lunch break', labelFr: 'Pause déjeuner' },
      {
        type: 'sessions',
        start: '12:40',
        sessions: [{ kind: 'panel', title: 'Tech Jobs & AI: Surviving Automation, Excelling at Creating Value', description: 'Discuss how to navigate AI-driven automation and create lasting value in tech careers.', descriptionFr: 'Échangeons sur la façon de naviguer dans l’automatisation portée par l’IA et de créer une valeur durable dans les carrières tech.', start: '12:40', end: '13:25', speakers: ['Daniele Procida', 'Veliswa Boya', 'Leslye Nkwa', 'Marc Daha'], room: 'Ndolè', lang: 'EN / FR' }],
      },
      {
        type: 'sessions',
        start: '13:30',
        sessions: [
          { kind: 'talk', title: "Hacking with Python: Cameroon's Digital Security", description: 'Examine how Python can be used in cybersecurity and Cameroon’s digital security landscape.', descriptionFr: 'Examine comment Python peut servir en cybersécurité et dans le paysage de la sécurité numérique au Cameroun.', start: '13:30', end: '13:55', speaker: 'Mvenyi Donald', room: 'Koki', topic: 'Python / Security', topicFr: 'Python / Sécurité', lang: 'EN' },
          { kind: 'talk', title: 'L’importance de la cohérence des données : 03 bonnes pratiques', description: 'Explore three practices for keeping data consistent across systems and workflows.', descriptionFr: 'Explore trois pratiques pour garder des données cohérentes entre systèmes et workflows.', start: '13:30', end: '13:55', speaker: 'Leslye Nkwa', room: 'Eru', topic: 'AI / Data Science', topicFr: 'IA / Data science', lang: 'FR' },
          { kind: 'talk', title: 'AI-Powered Smart Agriculture: Greenhouse & Poultry Systems', description: 'Explore AI-enabled monitoring and automation for greenhouse and poultry systems.', descriptionFr: 'Explore la surveillance et l’automatisation par l’IA pour les serres et les élevages de volailles.', start: '13:30', end: '13:55', speaker: 'Ayuk Princelen Tanyi', room: 'Ndolè', topic: 'IoT & Hardware', topicFr: 'IoT et matériel', lang: 'EN' },
        ],
      },
      {
        type: 'sessions',
        start: '14:00',
        sessions: [
          { kind: 'talk', title: 'You Don’t Need an App: Solving Real Problems With a Dumb WhatsApp Bot', description: 'Build a simple WhatsApp bot to solve a real problem without developing a full app.', descriptionFr: 'Construis un simple bot WhatsApp pour résoudre un vrai problème sans développer une application complète.', start: '14:00', end: '14:25', speaker: 'Chifen Sama', room: 'Ndolè', lang: 'EN' },
          { kind: 'talk', title: 'Maximizing the Use of Open Source', description: 'Explore ways to make greater use of open-source tools and communities.', descriptionFr: 'Explore des façons de tirer davantage parti des outils et des communautés open source.', start: '14:00', end: '14:25', speaker: 'Samuel Tiokeng', room: 'Ndolè', lang: 'EN' },
        ],
      },
      { type: 'break', start: '14:25', end: '14:45', label: 'Coffee break', labelFr: 'Pause café' },
      {
        type: 'sessions',
        start: '14:45',
        sessions: [{ kind: 'lightning', title: 'Lightning talks — open floor (5-min slots, all attendees welcome)', description: 'Short five-minute talks give attendees a chance to share an idea, demo or project.', descriptionFr: 'De courtes interventions de cinq minutes permettent aux participants de partager une idée, une démo ou un projet.', start: '14:45', end: '15:15', room: 'Ndolè', lang: 'EN / FR' }],
      },
      { type: 'break', start: '15:15', end: '16:10', label: 'Closing ceremony + community games — awards, photos, networking', labelFr: 'Cérémonie de clôture + jeux communautaires — remises de prix, photos, networking' },
      { type: 'break', start: '16:10', label: 'End of Day 3 — see you next year!', labelFr: 'Fin du jour 3 — à l’année prochaine !' },
    ],
  },
];

const FR_WEEKDAYS: Record<string, string> = { Monday: 'lundi', Tuesday: 'mardi', Wednesday: 'mercredi', Thursday: 'jeudi', Friday: 'vendredi', Saturday: 'samedi', Sunday: 'dimanche' };
const FR_MONTHS: Record<string, [string, string]> = {
  January: ['janvier', 'janv.'], February: ['février', 'févr.'], March: ['mars', 'mars'], April: ['avril', 'avr.'],
  May: ['mai', 'mai'], June: ['juin', 'juin'], July: ['juillet', 'juil.'], August: ['août', 'août'],
  September: ['septembre', 'sept.'], October: ['octobre', 'oct.'], November: ['novembre', 'nov.'], December: ['décembre', 'déc.'],
};
const DATE_PARTS = /^([A-Za-z]+), ([A-Za-z]+) (\d+), (\d{4})$/;

/** "Thursday, September 17, 2026" → "jeudi 17 septembre 2026". */
export function dateFr(date: string) {
  const m = date.match(DATE_PARTS);
  if (!m || !FR_WEEKDAYS[m[1]] || !FR_MONTHS[m[2]]) return date;
  return `${FR_WEEKDAYS[m[1]]} ${m[3]} ${FR_MONTHS[m[2]][0]} ${m[4]}`;
}

/** "Thursday, September 17, 2026" → "17 sept." */
export function shortDateFr(date: string) {
  const m = date.match(DATE_PARTS);
  if (!m || !FR_MONTHS[m[2]]) return date;
  return `${m[3]} ${FR_MONTHS[m[2]][1]}`;
}

const minutes = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

/** "35 min", "1 h 05" — the length of a session, from its times. */
export function duration(start?: string, end?: string) {
  if (!start || !end) return undefined;
  const d = minutes(end) - minutes(start);
  if (d < 60) return `${d} min`;
  const h = Math.floor(d / 60);
  const m = d % 60;
  return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`;
}

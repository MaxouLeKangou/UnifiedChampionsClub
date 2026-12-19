/**
 * Contenu d'exemple du premier jour : textes et images de remplacement, à
 * corriger ensuite dans le Studio. Les noms de fichiers désignent des images du
 * dossier passé au script.
 */

export const discordUrl = 'https://discord.com/invite/5QrHJeNA8D'
export const twitchUrl = 'https://www.twitch.tv/unifiedchampions'

export const siteSettings = {
  discordUrl,
  twitchUrl,
  instagramUrl: 'https://www.instagram.com/unifiedchampionsclub/',
  xUrl: 'https://x.com/eunifiedchamps',
  footerText: 'Le club esport de l’université Marie et Louis Pasteur. On joue ensemble, on s’entraîne ensemble, on fabrique tout ce qui va avec.',
  footerCredits: 'Site en préparation : photos d’illustration (Unsplash, Pexels), visuels des jeux © Riot Games, Psyonix et Nintendo ; adversaires, noms des équipes, dates, effectifs, produits et prix d’exemple.',
  shop: { pickupEnabled: true, pickupLabel: 'Retrait sur place', shippingEnabled: false, shippingCountries: ['FR'] },
  defaultSeo: {
    title: 'Unified Champions Club',
    description: 'Le club esport de l’université Marie et Louis Pasteur (Franche-Comté) : des équipes sur plusieurs jeux, et des étudiants avant tout.',
  },
}

export const homepage = {
  hero: {
    wallWord: 'Champions',
    title: 'United',
    accent: 'to',
    titleEnd: 'win',
    handTag: 'game time',
    bandWords: ['Game time', 'United to win'],
  },
  newsSection: {
    title: 'actus',
    accent: 'Les',
    subtitle: 'Candidatures, tournois, événements.',
    note: 'Concept : exemples d’actus (textes et dates à remplacer).',
  },
  teamsHeading: { title: 'équipes', accent: 'Les' },
  teamsSubtitle: 'Plusieurs jeux, un seul maillot.',
  teamsNote: 'Ces visuels sont des bases de travail : des idées et des concepts, à reprendre par des spécialistes de la 3D, de l’illustration, de la photo et du motion.',
  shopSection: {
    title: 'boutique',
    accent: 'La',
    subtitle: 'Porte les couleurs.',
    announcement: 'maillots, hoodies, goodies',
    note: 'Concept : photos de studio avec mannequins pour montrer l’ambiance. Mannequins et vêtements sont d’illustration (seul le lion est celui du club) : un vrai shooting les remplacera.',
  },
  gameDay: { title: 'Game day', tagline: 'Viens crier avec nous.', handTag: 'c’est ce soir' },
  club: {
    title: 'Étudiants',
    accent: 'd’abord.',
    paragraphs: [
      'Unified Champions Club est né au département MMI de Montbéliard. On s’y entraîne comme une équipe, et on y fabrique tout ce qui va avec : affiches, vidéos, streams, site web.',
      'L’association est présidée par Pascal Chatonnay, chef du département MMI. L’engagement au club peut aussi compter dans les études.',
    ],
    caption: 'la famille',
  },
  stats: [
    { _key: 'bonus', _type: 'stat', source: 'manual', value: '+0,25', label: 'point de bonus maximum par module', icon: 'academic-cap' },
    { _key: 'since', _type: 'stat', source: 'manual', value: '2021', label: 'l’année des débuts du club', icon: 'calendar-days' },
    { _key: 'games', _type: 'stat', source: 'gameCount', label: 'jeux, du tactique au karting', icon: 'squares-2x2' },
  ],
  join: {
    title: 'Rejoins',
    accent: 'le club',
    text: 'Joueur, caster, monteur, graphiste ou supporter : passe sur le Discord.',
    handTag: 'et toi ?',
  },
  sectionOrder: ['news', 'teams', 'shop', 'gameDay', 'club', 'join'],
}

interface SeedSquad {
  slug: string
  name: string
  level: string
  startsAt: string
}

export interface SeedGame {
  slug: string
  /** Préfixe des fichiers d'images du jeu. */
  key: string
  name: string
  verticalWord: string
  handTag: string
  tone: 'dark' | 'hot' | 'paper'
  wordSide: 'left' | 'right'
  wordScale: number
  tagPosition: 'topLeft' | 'topRight' | 'middleLeft' | 'middleRight'
  focusY: number
  alt: string
  roles: string[]
  squads: SeedSquad[]
}

const competition = 'Compétition universitaire'
const progression = 'Progression'

export const games: SeedGame[] = [
  {
    slug: 'valorant',
    key: 'val',
    name: 'Valorant',
    verticalWord: 'Valorant',
    handTag: 'ace !',
    tone: 'dark',
    wordSide: 'right',
    wordScale: 23,
    tagPosition: 'topRight',
    focusY: 10,
    alt: 'Jett, agente de Valorant',
    roles: ['Duelliste', 'Contrôleur', 'Sentinelle', 'Initiateur', 'Flex'],
    squads: [
      { slug: 'spike', name: 'Spike', level: competition, startsAt: '2027-01-16T20:30:00+01:00' },
      { slug: 'defuse', name: 'Defuse', level: progression, startsAt: '2027-01-17T15:00:00+01:00' },
    ],
  },
  {
    slug: 'league-of-legends',
    key: 'lol',
    name: 'League of Legends',
    verticalWord: 'League',
    handTag: 'pentakill !',
    tone: 'hot',
    wordSide: 'left',
    wordScale: 30,
    tagPosition: 'middleRight',
    focusY: 4,
    alt: 'Jinx, championne de League of Legends',
    roles: ['Toplaner', 'Jungler', 'Midlaner', 'ADC', 'Support'],
    squads: [
      { slug: 'nexus', name: 'Nexus', level: competition, startsAt: '2027-01-20T19:00:00+01:00' },
      { slug: 'baron', name: 'Baron', level: progression, startsAt: '2027-01-21T19:00:00+01:00' },
    ],
  },
  {
    slug: 'rocket-league',
    key: 'rl',
    name: 'Rocket League',
    verticalWord: 'Rocket',
    handTag: 'what a save !',
    tone: 'dark',
    wordSide: 'right',
    wordScale: 30,
    tagPosition: 'topLeft',
    focusY: 40,
    alt: 'Une voiture devant le ballon de Rocket League',
    roles: ['Buteur', 'Passeur', 'Défenseur'],
    squads: [
      { slug: 'boost', name: 'Boost', level: competition, startsAt: '2027-01-23T14:00:00+01:00' },
      { slug: 'aerial', name: 'Aerial', level: progression, startsAt: '2027-01-24T14:00:00+01:00' },
    ],
  },
  {
    slug: 'mario-kart',
    key: 'mk',
    name: 'Mario Kart',
    verticalWord: 'Mario',
    handTag: 'here we go !',
    tone: 'paper',
    wordSide: 'left',
    wordScale: 36,
    tagPosition: 'topLeft',
    focusY: 45,
    alt: 'Mario dans son kart',
    roles: ['Pilote 1', 'Pilote 2', 'Pilote 3', 'Pilote 4'],
    squads: [
      { slug: 'rainbow', name: 'Rainbow', level: 'Ouverte à tous les niveaux', startsAt: '2027-01-27T18:30:00+01:00' },
    ],
  },
]

export const news = [
  {
    id: 'applications',
    kind: 'applications',
    status: 'open',
    title: 'Candidatures\nouvertes',
    deadline: '2027-01-10',
    handTag: 'on recrute !',
    summary: 'Joueurs, casters, graphistes, monteurs, développeurs : le club recrute pour la saison 2026-27. Aucun niveau minimum, juste l’envie de progresser en équipe.',
    ctaLabel: 'Candidater',
    featured: true,
    publishedAt: '2026-12-15T09:00:00+01:00',
  },
  {
    id: 'tournament',
    kind: 'tournament',
    status: 'registration',
    title: 'Tournoi inter-IUT Rocket League',
    eventDate: '2027-01-24',
    featured: false,
    publishedAt: '2026-12-14T09:00:00+01:00',
  },
  {
    id: 'openDay',
    kind: 'openDay',
    status: 'upcoming',
    title: 'Portes ouvertes du département MMI',
    eventDate: '2027-02-06',
    featured: false,
    publishedAt: '2026-12-13T09:00:00+01:00',
  },
  {
    id: 'launch',
    kind: 'event',
    status: 'upcoming',
    title: 'Soirée de lancement de la saison',
    eventDate: '2027-02-13',
    featured: false,
    publishedAt: '2026-12-12T09:00:00+01:00',
  },
]

export const products = [
  { slug: 'jersey', name: 'Maillot 2026-27', subtitle: 'domicile', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { slug: 'hoodie', name: 'Hoodie du club', subtitle: 'coton épais', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { slug: 'cap', name: 'Casquette', subtitle: 'brodée', sizes: ['taille unique'] },
  { slug: 'mousepad', key: 'pad', name: 'Tapis de souris', subtitle: 'XXL', sizes: ['90 × 40 cm'] },
]

export const legalPages = [
  { slug: 'legal', title: 'Mentions légales', about: 'éditeur du site, responsable de publication, hébergeur et contact' },
  { slug: 'privacy', title: 'Politique de confidentialité', about: 'données mesurées, durée de conservation et droits des visiteurs' },
  { slug: 'terms', title: 'Conditions générales de vente', about: 'commande, paiement, livraison, rétractation et médiateur de la consommation' },
]

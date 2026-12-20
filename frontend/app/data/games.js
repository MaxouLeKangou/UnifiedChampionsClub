// Jeux, équipes, joueurs et prochains matchs. Tout est un exemple, sauf UC Spike.
// `key` est le préfixe des visuels (public/img/l-<key>-*.webp) et la classe CSS du jeu.

const roster = (portraits, roles) => roles.map((role, i) => ({ portrait: portraits[i], role, nickname: '[Pseudo]' }))

const valorantRoles = ['Duelliste', 'Contrôleur', 'Sentinelle', 'Initiateur', 'Flex']
const lolRoles = ['Toplaner', 'Jungler', 'Midlaner', 'ADC', 'Support']
const rocketRoles = ['Buteur', 'Passeur', 'Défenseur']
const kartRoles = ['Pilote 1', 'Pilote 2', 'Pilote 3', 'Pilote 4']

export const games = [
  {
    slug: 'valorant',
    key: 'val',
    tone: 'dark',
    name: 'Valorant',
    title: ['Valorant'],
    word: 'Valorant',
    handTag: 'ace !',
    alt: 'Visuel Valorant : Jett, agente de Valorant',
    next: { day: 'Sam. 16', time: 'jan. · 20h30' },
    squads: [
      { slug: 'spike', name: 'Spike', rank: 'Équipe 1', level: 'Compétition universitaire', next: 'Sam. 16 jan. · 20h30', players: roster(['p1', 'p2', 'p3', 'p4', 'p5'], valorantRoles) },
      { slug: 'defuse', name: 'Defuse', rank: 'Équipe 2', level: 'Progression', next: 'Dim. 17 jan. · 15h00', players: roster(['p2', 'p3', 'p4', 'p5', 'p6'], valorantRoles) },
    ],
  },
  {
    slug: 'leagueoflegends',
    key: 'lol',
    tone: 'hot',
    name: 'League of Legends',
    title: ['League of', 'Legends'],
    word: 'League',
    handTag: 'pentakill !',
    alt: 'Visuel League of Legends : Jinx, championne de League of Legends',
    next: { day: 'Mer. 20', time: 'jan. · 19h00' },
    squads: [
      { slug: 'nexus', name: 'Nexus', rank: 'Équipe 1', level: 'Compétition universitaire', next: 'Mer. 20 jan. · 19h00', players: roster(['p3', 'p4', 'p5', 'p6', 'p1'], lolRoles) },
      { slug: 'baron', name: 'Baron', rank: 'Équipe 2', level: 'Progression', next: 'Jeu. 21 jan. · 19h00', players: roster(['p4', 'p5', 'p6', 'p1', 'p2'], lolRoles) },
    ],
  },
  {
    slug: 'rocketleague',
    key: 'rl',
    tone: 'dark',
    name: 'Rocket League',
    title: ['Rocket', 'League'],
    word: 'Rocket',
    handTag: 'what a save !',
    alt: 'Visuel Rocket League : une voiture devant le ballon de Rocket League',
    next: { day: 'Sam. 23', time: 'jan. · 14h00' },
    squads: [
      { slug: 'boost', name: 'Boost', rank: 'Équipe 1', level: 'Compétition universitaire', next: 'Sam. 23 jan. · 14h00', players: roster(['p5', 'p6', 'p1'], rocketRoles) },
      { slug: 'aerial', name: 'Aerial', rank: 'Équipe 2', level: 'Progression', next: 'Dim. 24 jan. · 14h00', players: roster(['p6', 'p1', 'p2'], rocketRoles) },
    ],
  },
  {
    slug: 'mariokart',
    key: 'mk',
    tone: 'paper',
    name: 'Mario Kart',
    title: ['Mario', 'Kart'],
    word: 'Mario',
    handTag: 'here we go !',
    alt: 'Visuel Mario Kart : Mario dans son kart',
    next: { day: 'Mer. 27', time: 'jan. · 18h30' },
    squads: [
      { slug: 'rainbow', name: 'Rainbow', rank: 'Équipe unique', level: 'Ouverte à tous les niveaux', next: 'Mer. 27 jan. · 18h30', players: roster(['p1', 'p2', 'p3', 'p4'], kartRoles) },
    ],
  },
]

export const teamCount = (game) => `${game.squads.length} équipe${game.squads.length > 1 ? 's' : ''}`

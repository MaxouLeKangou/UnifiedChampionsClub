/** Icônes Heroicons (20 solid) du site, embarquées dans le paquet client. */
export const iconNames = [
  'academic-cap',
  'arrow-long-right',
  'arrow-up-right',
  'bars-3',
  'bell',
  'bolt',
  'calendar-days',
  'camera',
  'chat-bubble-left-right',
  'clock',
  'flag',
  'play',
  'squares-2x2',
  'trophy',
  'user-group',
  'user-plus',
  'x-mark',
] as const

export type IconName = typeof iconNames[number]

export const iconId = (name: IconName) => `heroicons:${name}-20-solid`

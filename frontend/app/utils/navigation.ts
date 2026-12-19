/** Sections de la landing reprises dans les menus. */
export const navigationLinks = [
  { label: 'Actus', hash: '#news' },
  { label: 'Équipes', hash: '#teams' },
  { label: 'Boutique', hash: '#shop' },
  { label: 'Game day', hash: '#gameday' },
  { label: 'Le club', hash: '#club' },
  { label: 'Rejoindre', hash: '#join' },
]

/** La boutique disparaît des menus tant qu'elle n'est pas ouverte. */
export function siteLinks(shopEnabled: boolean) {
  return navigationLinks.filter(link => shopEnabled || link.hash !== '#shop')
}

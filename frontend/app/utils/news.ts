/** Choix des actus affichées sur la landing. */

interface Selectable {
  status: string
  featured: boolean
  publishedAt: string | null
}

const listLength = 3

const newestFirst = (a: Selectable, b: Selectable) =>
  Date.parse(b.publishedAt ?? '') - Date.parse(a.publishedAt ?? '') || 0

/**
 * La une est l'actu « à la une » la plus récente, ou à défaut la plus récente.
 * Les actus terminées sont écartées.
 */
export function selectNews<T extends Selectable>(entries: T[]) {
  const current = entries.filter(entry => entry.status !== 'finished').sort(newestFirst)
  const lead = current.find(entry => entry.featured) ?? current[0]

  return { lead, others: current.filter(entry => entry !== lead).slice(0, listLength) }
}

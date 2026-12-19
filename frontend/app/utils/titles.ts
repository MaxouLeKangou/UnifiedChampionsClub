/**
 * Titres en capitales condensées : aucun mot ne doit être coupé. La taille est
 * calculée d'après la longueur des lignes, avant tout JavaScript ; le
 * composable useFit ne fait ensuite que réduire s'il reste un débordement.
 */

/** Largeurs moyennes dans Archivo 900 condensé, relevées sur la maquette. */
const letterWidth = 0.48
const spaceWidth = 0.2
/** Part de la boîte qu'un titre peut occuper, en pourcentage. */
const usableWidth = 90
const fitMargin = 0.98

/** Répartit un titre sur deux lignes au plus, les plus équilibrées possible. */
export function splitTitle(title: string): string[] {
  const words = title.trim().split(/\s+/).filter(Boolean)
  if (words.length <= 2) return words

  const candidates = words.slice(1).map((_, index) => [
    words.slice(0, index + 1).join(' '),
    words.slice(index + 1).join(' '),
  ])
  const longest = (lines: string[]) => Math.max(...lines.map(line => line.length))

  // À égalité, la première ligne la plus longue l'emporte.
  return candidates.reduce((best, lines) => (longest(lines) <= longest(best) ? lines : best))
}

function lineWidth(line: string) {
  const spaces = line.split(' ').length - 1
  return (line.length - spaces) * letterWidth + spaces * spaceWidth
}

/** Corps du titre, en cqw, qui tient dans sa boîte sans dépasser « maximum ». */
export function titleSize(lines: string[], maximum: number) {
  const widest = Math.max(0, ...lines.map(lineWidth))
  if (widest === 0) return maximum
  return Math.min(maximum, Math.floor((usableWidth / widest) * 10) / 10)
}

/** Corps réduit d'un titre qui déborde de sa boîte. */
export function fittedSize(size: number, room: number, widest: number) {
  return widest > room ? size * (room / widest) * fitMargin : size
}

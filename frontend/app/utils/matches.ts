/** La prochaine rencontre se calcule : rien n'est saisi en double. */

interface Scheduled {
  startsAt: string
  gameId: string | null
}

const soonestFirst = (a: Scheduled, b: Scheduled) => Date.parse(a.startsAt) - Date.parse(b.startsAt)

/** La prochaine rencontre de chaque jeu, de la plus proche à la plus lointaine. */
export function nextMatchPerGame<T extends Scheduled>(matches: T[]) {
  const byGame = new Map<string | null, T>()
  for (const match of [...matches].sort(soonestFirst)) {
    if (!byGame.has(match.gameId)) byGame.set(match.gameId, match)
  }
  return [...byGame.values()]
}

export function nextMatchOfGame<T extends Scheduled>(matches: T[], gameId: string) {
  return nextMatchPerGame(matches).find(match => match.gameId === gameId)
}

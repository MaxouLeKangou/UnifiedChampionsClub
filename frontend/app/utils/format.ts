/** « 1 équipe », « 3 équipes » : un compteur se calcule, il ne s'écrit pas. */
export function countLabel(count: number, singular: string) {
  return `${count} ${singular}${count > 1 ? 's' : ''}`
}

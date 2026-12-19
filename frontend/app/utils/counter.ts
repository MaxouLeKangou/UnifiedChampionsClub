/** Au-delà, le compte part de près de la fin : une année ne défile pas depuis zéro. */
const largeNumber = 1000
const largeStart = 40

/**
 * Texte d'un chiffre pendant son compte, « progress » allant de 0 à 1. Un texte
 * qui n'est pas un nombre seul (« +0,25 », « 2021 ») est rendu tel quel.
 */
export function countUp(text: string, progress: number) {
  const [, sign = '', digits] = text.match(/^(\+?)(\d+(?:,\d+)?)$/) ?? []
  if (!digits || progress >= 1) return text

  const end = Number(digits.replace(',', '.'))
  const start = end > largeNumber ? end - largeStart : 0
  const eased = 1 - (1 - Math.max(0, progress)) ** 3

  return sign + (start + (end - start) * eased).toFixed(digits.split(',')[1]?.length ?? 0).replace('.', ',')
}

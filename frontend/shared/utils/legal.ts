/** Texte provisoire d'une page légale : marqué dans Sanity, jamais indexé. */
const marker = '[FICTIF]'

interface LegalText {
  title?: string | null
  body?: unknown
}

export function isFictive(page: LegalText) {
  return JSON.stringify([page.title, page.body]).includes(marker)
}

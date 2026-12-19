/** Pages à rafraîchir après une publication dans Sanity. */

export interface PageSlugs {
  games: string[]
  products: string[]
}

const legalPaths = ['/legal', '/privacy', '/terms']
const slugPattern = /^[a-z0-9-]+$/

/** Ajoute l'adresse du document publié, qui peut avoir disparu de la liste. */
function withSlug(slugs: string[], slug: string | undefined) {
  return slug && slugPattern.test(slug) ? [...new Set([...slugs, slug])] : slugs
}

/**
 * Un jeu, une équipe, un joueur ou une rencontre apparaît sur la landing et sur
 * toutes les pages de jeu (liens « autres jeux », prochaine rencontre).
 */
export function pathsToRevalidate(documentType: string, slugs: PageSlugs, documentSlug?: string): string[] {
  const teamPaths = (games: string[]) => games.map(slug => `/teams/${slug}`)
  const shopPaths = (products: string[]) => ['/shop', ...products.map(slug => `/shop/${slug}`)]

  switch (documentType) {
    case 'game':
      return ['/', ...teamPaths(withSlug(slugs.games, documentSlug))]
    case 'squad':
    case 'player':
    case 'match':
      return ['/', ...teamPaths(slugs.games)]
    case 'news':
      return ['/']
    case 'product':
      return ['/', ...shopPaths(withSlug(slugs.products, documentSlug))]
    case 'legalPage':
      return legalPaths
    case 'siteSettings':
    case 'homepage':
      return ['/', ...teamPaths(slugs.games), ...shopPaths(slugs.products), ...legalPaths]
    default:
      return []
  }
}

/** Nuxt met aussi en cache les données de navigation de chaque page. */
export function withPayloads(paths: string[]) {
  return paths.flatMap(path => [path, `${path === '/' ? '' : path}/_payload.json`])
}

/**
 * Demande à l'hébergeur de régénérer chaque page. Rend les adresses en échec ;
 * une page absente (404) n'en est pas un.
 */
export async function revalidatePaths(origin: string, paths: string[], token: string) {
  const results = await Promise.all(paths.map(async (path) => {
    try {
      const response = await fetch(new URL(path, origin), { headers: { 'x-prerender-revalidate': token } })
      return response.status < 500 ? undefined : path
    }
    catch {
      return path
    }
  }))

  return results.filter(path => path !== undefined)
}

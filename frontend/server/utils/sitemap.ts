/** Plan du site : seulement les pages que les moteurs peuvent indexer. */

interface SitemapContent {
  games: string[]
  products: string[]
  legal: { slug: string, fictive: boolean }[]
}

export function sitemapPaths({ games, products, legal }: SitemapContent, shopEnabled: boolean) {
  return [
    '/',
    ...games.map(slug => `/teams/${slug}`),
    ...(shopEnabled ? ['/shop', ...products.map(slug => `/shop/${slug}`)] : []),
    ...legal.filter(page => !page.fictive).map(page => `/${page.slug}`),
  ]
}

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&apos;' }

export function sitemapXml(origin: string, paths: string[]) {
  const urls = paths.map((path) => {
    const url = new URL(path, origin).href.replace(/[&<>"']/g, character => entities[character]!)
    return `  <url><loc>${url}</loc></url>`
  })

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
}

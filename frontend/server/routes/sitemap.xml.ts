import { pageSlugsQuery } from '../../app/queries/slugs'
import { legalPagesQuery } from '../../app/queries/legal'
import { isFictive } from '../../shared/utils/legal'

export default defineEventHandler(async (event) => {
  const { public: { siteUrl, shopEnabled } } = useRuntimeConfig(event)
  const client = useSanity().client.withConfig({ stega: false })
  const [slugs, pages] = await Promise.all([client.fetch(pageSlugsQuery), client.fetch<{ slug: string, title: string | null, body: unknown }[]>(legalPagesQuery)])

  const legal = pages.map(page => ({ slug: page.slug, fictive: isFictive(page) }))
  const paths = sitemapPaths({ games: slugs.games, products: slugs.products, legal }, Boolean(shopEnabled))

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return sitemapXml(String(siteUrl || getRequestURL(event).origin), paths)
})

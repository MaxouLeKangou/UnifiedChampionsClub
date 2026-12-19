/**
 * Toujours ouvert à l'exploration : tant que l'indexation est fermée, c'est
 * l'en-tête « noindex » qui écarte les pages, et il doit pouvoir être lu.
 */
export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig(event)
  const sitemap = new URL('/sitemap.xml', String(siteUrl || getRequestURL(event).origin))

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return `User-agent: *\nAllow: /\nSitemap: ${sitemap.href}\n`
})

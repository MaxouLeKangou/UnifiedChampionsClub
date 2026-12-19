/** Tant que le domaine n'a pas basculé, aucune page n'est indexée. */
export default defineEventHandler((event) => {
  if (!useRuntimeConfig(event).public.allowIndexing) {
    setHeader(event, 'X-Robots-Tag', 'noindex, nofollow')
  }
})

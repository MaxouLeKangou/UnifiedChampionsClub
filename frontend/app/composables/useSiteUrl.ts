/**
 * Adresse complète d'une page. Le domaine vient de NUXT_PUBLIC_SITE_URL, sinon
 * de la requête : aucun nom de domaine n'est écrit dans le code.
 */
export function useSiteUrl(path: string) {
  const { siteUrl } = useRuntimeConfig().public
  return new URL(path, String(siteUrl || useRequestURL().origin)).href
}

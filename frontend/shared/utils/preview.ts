/**
 * Cookies de l'aperçu. « bypass » fait sauter le cache de l'hébergeur ;
 * « module » est celui que @nuxtjs/sanity attend pour lire les brouillons.
 * Les deux sont exigés.
 */
export const previewCookies = {
  bypass: '__prerender_bypass',
  module: 'sanity-preview-id',
} as const

export function isPreviewRequest(bypassCookie: string | null | undefined, bypassToken: string) {
  return bypassToken !== '' && bypassCookie === bypassToken
}

/** Destination d'une redirection : uniquement une page de ce site. */
export function localPath(path: unknown) {
  return typeof path === 'string' && /^\/(?![/\\])/.test(path) ? path : '/'
}

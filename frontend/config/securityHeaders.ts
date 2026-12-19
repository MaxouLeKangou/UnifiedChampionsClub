/**
 * En-têtes de sécurité, posés par les règles de routes. Pas de jeton à usage
 * unique dans la politique de contenu : les pages sont mises en cache.
 */
export function securityHeaders(studioUrl: string | undefined): Record<string, string> {
  // Seul le Studio peut afficher le site dans un cadre, et seulement pour l'aperçu.
  const frameAncestors = studioUrl ? `'self' ${new URL(studioUrl).origin}` : `'self'`

  const policy = {
    'default-src': `'self'`,
    // Nuxt écrit en ligne sa configuration et ses données.
    'script-src': `'self' 'unsafe-inline'`,
    'style-src': `'self' 'unsafe-inline'`,
    'img-src': `'self' data: https://cdn.sanity.io`,
    'font-src': `'self'`,
    // Contenu relu depuis le navigateur au fil de la navigation.
    'connect-src': `'self' https://*.api.sanity.io https://*.apicdn.sanity.io wss://*.api.sanity.io`,
    'object-src': `'none'`,
    'base-uri': `'self'`,
    'form-action': `'self'`,
    'frame-ancestors': frameAncestors,
  }

  return {
    'Content-Security-Policy': Object.entries(policy).map(([name, value]) => `${name} ${value}`).join('; '),
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  }
}

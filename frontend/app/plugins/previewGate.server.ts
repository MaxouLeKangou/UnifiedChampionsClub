/**
 * Les brouillons ne sont lus que si la requête contourne aussi le cache de
 * l'hébergeur : sans cela, un brouillon pourrait être mis en cache et servi à
 * tout le monde. S'exécute après le plugin de @nuxtjs/sanity.
 */
export default defineNuxtPlugin({
  name: 'preview-gate',
  enforce: 'post',
  setup() {
    const state = useSanityVisualEditingState()
    if (!state?.enabled) return

    const bypass = useCookie(previewCookies.bypass, { readonly: true, decode: value => value })
    state.enabled = isPreviewRequest(bypass.value, useRuntimeConfig().bypassToken)
    if (!state.enabled) return

    useResponseHeader('Cache-Control').value = 'private, no-store'
    useResponseHeader('X-Robots-Tag').value = 'noindex'

    // Posé dès le serveur : ni intro ni animation, même avant le chargement du script.
    useHead({ htmlAttrs: { class: 'seen still' } })
  },
})

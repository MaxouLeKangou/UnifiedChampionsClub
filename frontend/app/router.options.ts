import type { RouterConfig } from '@nuxt/schema'

/**
 * Le défilement est piloté par le plugin motion : fluide vers une ancre de la
 * page courante, immédiat d'une page à l'autre.
 */
export default {
  scrollBehavior(to, from, savedPosition) {
    const nuxtApp = useNuxtApp()

    // Au premier affichage, le navigateur se place seul.
    if (from.matched.length === 0) return false

    if (to.path === from.path) {
      nuxtApp.$motion?.scrollTo(to.hash || 0)
      return false
    }

    // Une autre page : attendre qu'elle soit rendue avant de se placer.
    return new Promise((resolve) => {
      nuxtApp.hooks.hookOnce('page:finish', async () => {
        await nextTick()
        resolve(savedPosition ?? (to.hash ? { el: to.hash, behavior: 'instant' } : { top: 0, behavior: 'instant' }))
      })
    })
  },
} satisfies RouterConfig

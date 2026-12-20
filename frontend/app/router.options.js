// Le défilement vers une ancre est géré par useShowcase : le routeur remet seulement en haut,
// ou à la position quittée au retour, sans défilement animé.
export default {
  scrollBehavior(to, from, savedPosition) {
    if (to.path === from.path) return false
    const position = savedPosition || (to.hash ? null : { left: 0, top: 0 })
    if (!position) return false
    const nuxtApp = useNuxtApp()
    return new Promise((resolve) => {
      nuxtApp.hooks.hookOnce('page:finish', () => requestAnimationFrame(() => resolve({ ...position, behavior: 'instant' })))
    })
  },
}

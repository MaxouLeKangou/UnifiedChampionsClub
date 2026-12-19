/** Boutique fermée : ses pages n'existent pas. */
export default defineNuxtRouteMiddleware(() => {
  if (!useShopEnabled()) {
    return abortNavigation(createError({ statusCode: 404, statusMessage: 'Page introuvable' }))
  }
})

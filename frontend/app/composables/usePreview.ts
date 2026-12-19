/**
 * Vrai dans l'aperçu du Studio : pas d'intro, d'apparitions ni de parallaxe,
 * pour que tout le contenu soit visible et cliquable.
 */
export function usePreview() {
  const state = useSanityVisualEditingState()
  return computed(() => Boolean(state?.enabled))
}

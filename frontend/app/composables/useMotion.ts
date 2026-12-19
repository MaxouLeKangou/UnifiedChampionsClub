/** Défilement et animations (plugin motion.client). Absent côté serveur. */
export function useMotion() {
  return useNuxtApp().$motion
}

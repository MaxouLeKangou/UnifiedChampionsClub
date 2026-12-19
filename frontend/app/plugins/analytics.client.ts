import { inject } from '@vercel/analytics'

/** Mesure d'audience, en production seulement pour épargner le quota. */
export default defineNuxtPlugin(() => {
  if (useRuntimeConfig().public.analyticsEnabled) inject({ framework: 'nuxt' })
})

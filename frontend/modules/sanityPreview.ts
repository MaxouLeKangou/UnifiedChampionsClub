import { defineNuxtModule } from 'nuxt/kit'

/**
 * Retire les routes d'activation de @nuxtjs/sanity : les nôtres, dans
 * server/api/preview/, posent en plus le cookie qui contourne le cache.
 */
export default defineNuxtModule({
  meta: { name: 'sanity-preview-routes' },
  setup(_options, nuxt) {
    nuxt.hook('modules:done', () => {
      nuxt.options.serverHandlers = nuxt.options.serverHandlers.filter(
        ({ handler }) => !/@nuxtjs\/sanity\/.*routes\/preview\/(enable|disable)/.test(handler ?? ''),
      )
    })
  },
})

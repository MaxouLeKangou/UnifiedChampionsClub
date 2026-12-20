const styles = ['00-tokens', '00a-locomotive', '01-base', '02-type', '03-layout', '04-components', '05-sections', '06-intro', '07-fx']

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  // Le CSS de la maquette, dans son ordre d'origine.
  css: styles.map((name) => `~/assets/css/${name}.css`),
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Unified Champions Club, game time',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'description', content: 'Unified Champions Club, le club esport de l’université Marie et Louis Pasteur.' },
        // Visuels et contenus provisoires : le site ne doit pas être référencé.
        { name: 'robots', content: 'noindex' },
      ],
      link: [{ rel: 'icon', type: 'image/webp', href: '/img/lion.webp' }],
    },
  },
  // Toutes les pages sont générées en HTML statique au build.
  nitro: { prerender: { crawlLinks: true, routes: ['/'] } },
})

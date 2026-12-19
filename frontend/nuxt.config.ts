import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon'],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/logos/lion-violet.svg' }],
    },
  },

  css: ['~/assets/css/main.css'],

  compatibilityDate: '2026-12-01',

  vite: {
    plugins: [tailwindcss()],
  },

  typescript: {
    strict: true,
  },

  eslint: {
    config: { stylistic: true },
  },

  // Polices auto-hébergées (public/fonts) : aucune requête vers Google.
  // « stretch » déclare l'axe de largeur d'Archivo, dont les titres condensés dépendent.
  fonts: {
    providers: {
      adobe: false,
      bunny: false,
      fontshare: false,
      fontsource: false,
      google: false,
      googleicons: false,
    },
    families: [
      {
        name: 'Archivo',
        src: '/fonts/archivo-latin-standard-normal.woff2',
        weight: '100 900',
        style: 'normal',
        stretch: '62% 125%',
        global: true,
        preload: true,
      },
      {
        name: 'Archivo',
        src: '/fonts/archivo-latin-standard-italic.woff2',
        weight: '100 900',
        style: 'italic',
        stretch: '62% 125%',
        global: true,
        preload: true,
      },
      {
        name: 'Bodoni Moda',
        src: '/fonts/fine.woff2',
        weight: '400 900',
        style: 'italic',
        global: true,
        preload: true,
      },
      {
        name: 'Sedgwick Ave Display',
        src: '/fonts/tag.woff2',
        weight: 400,
        style: 'normal',
        global: true,
      },
    ],
  },

  // Heroicons installé en local : pas d'appel à l'API Iconify.
  icon: {
    mode: 'svg',
    cssLayer: 'base',
    fallbackToApi: false,
    serverBundle: { collections: ['heroicons'] },
    clientBundle: { scan: true },
  },
})

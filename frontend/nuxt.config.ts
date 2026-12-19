import tailwindcss from '@tailwindcss/vite'

import { assertDeployVariables, bypassToken, environment, sanityPreview, sanityProject } from './config/environment'
import { iconId, iconNames } from './config/icons'
import { securityHeaders } from './config/securityHeaders'

assertDeployVariables()

/** Pages servies depuis le cache, puis revalidées par le webhook de Sanity. */
const cached = { isr: environment.isrExpiration }

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon', '@nuxt/image', '@nuxtjs/sanity', 'reka-ui/nuxt'],

  // En développement, le rechargement à chaud a besoin de plus de liberté.
  $production: {
    routeRules: {
      '/**': { headers: securityHeaders(sanityPreview?.studioUrl) },
    },
  },

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/logos/lion-violet.svg' }],
      // Avant le premier affichage, pour éviter un clignotement : pas d'intro si
      // elle a déjà été vue, ni quand le lien mène à une section de la page.
      script: [{ innerHTML: 'try{(location.hash&&location.hash!==\'#top\'||sessionStorage.getItem(\'ucIntro\'))&&document.documentElement.classList.add(\'seen\')}catch(e){}' }],
    },
  },

  css: ['~/assets/css/main.css'],

  // Secrets du serveur, jamais envoyés au navigateur. Surchargés au démarrage
  // par les variables NUXT_BYPASS_TOKEN et NUXT_SANITY_WEBHOOK_SECRET.
  runtimeConfig: {
    bypassToken,
    sanityWebhookSecret: '',
    public: {
      // Boutique masquée tant que NUXT_PUBLIC_SHOP_ENABLED ne vaut pas « true ».
      shopEnabled: false,
      // Domaine du site (NUXT_PUBLIC_SITE_URL), sinon celui de la requête.
      siteUrl: '',
      // « true » seulement quand le domaine du club pointe sur le site.
      allowIndexing: false,
      analyticsEnabled: environment.analyticsEnabled,
    },
  },

  routeRules: {
    '/': cached,
    '/teams/**': cached,
    '/shop/**': cached,
    '/legal': cached,
    '/privacy': cached,
    '/terms': cached,
  },

  compatibilityDate: '2026-12-01',

  // Le même jeton autorise la revalidation et le contournement du cache.
  nitro: {
    vercel: { config: { bypassToken: bypassToken || undefined } },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  typescript: {
    strict: true,
  },

  // L'outil d'édition visuelle de Sanity (plus de 200 Ko) ne sert qu'à l'aperçu :
  // il se charge à la demande, jamais d'avance chez les visiteurs.
  hooks: {
    'build:manifest': (manifest) => {
      for (const item of Object.values(manifest)) {
        item.dynamicImports = item.dynamicImports?.filter(key => !key.includes('visual-editing'))
      }
    },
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
    clientBundle: { icons: iconNames.map(iconId) },
  },

  // Les images de contenu viennent du CDN de Sanity (recadrage, AVIF ou WebP).
  image: {
    provider: 'sanity',
    sanity: {
      projectId: sanityProject.projectId,
      dataset: sanityProject.dataset,
    },
    screens: { sm: 560, md: 860, lg: 1100, xl: 1440 },
    quality: 75,
  },

  // Contenu publié, sans le CDN de Sanity : après une publication, la
  // revalidation doit lire la version à jour.
  sanity: {
    projectId: sanityProject.projectId,
    dataset: sanityProject.dataset,
    apiVersion: sanityProject.apiVersion,
    useCdn: false,
    perspective: 'published',
    // Aperçu des brouillons dans l'outil Presentation du Studio.
    visualEditing: sanityPreview && {
      ...sanityPreview,
      stega: true,
      previewMode: { enable: '/api/preview/enable', disable: '/api/preview/disable' },
    },
  },
})

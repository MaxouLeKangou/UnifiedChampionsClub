import { defineDocuments, defineLocations, type PresentationPluginOptions } from 'sanity/presentation'

import { previewUrl } from './env'

const home = { title: 'Accueil', href: '/' }

/** Page d'un jeu, puis la landing, où le document apparaît aussi. */
function gameLocations(title: string, slugPath: string) {
  return defineLocations({
    select: { title, slug: slugPath },
    resolve: document => ({
      locations: [
        ...(document?.slug ? [{ title: document.title || 'Page du jeu', href: `/teams/${document.slug}` }] : []),
        home,
      ],
    }),
  })
}

const homeOnly = defineLocations({ select: {}, resolve: () => ({ locations: [home] }) })

/** Aperçu des brouillons : le site s'affiche dans le Studio, avec des repères cliquables. */
export const presentationOptions: PresentationPluginOptions = {
  title: 'Aperçu',
  previewUrl: {
    initial: previewUrl,
    previewMode: {
      enable: '/api/preview/enable',
      disable: '/api/preview/disable',
      // Un lien d'aperçu partagé ouvrirait les brouillons à n'importe qui.
      shareAccess: false,
    },
  },
  resolve: {
    mainDocuments: defineDocuments([
      { route: '/', filter: `_type == "homepage"` },
      { route: '/teams/:slug', filter: `_type == "game" && slug.current == $slug` },
      { route: '/shop/:slug', filter: `_type == "product" && slug.current == $slug` },
      { route: '/:slug', filter: `_type == "legalPage" && slug.current == $slug` },
    ]),
    locations: {
      game: gameLocations('name', 'slug.current'),
      squad: gameLocations('name', 'game.slug.current'),
      player: gameLocations('nickname', 'squad.game.slug.current'),
      match: gameLocations('opponent', 'squad.game.slug.current'),
      product: defineLocations({
        select: { title: 'name', slug: 'slug.current' },
        resolve: document => ({
          locations: [
            ...(document?.slug ? [{ title: document.title || 'Produit', href: `/shop/${document.slug}` }] : []),
            { title: 'Boutique', href: '/shop' },
            home,
          ],
        }),
      }),
      news: homeOnly,
      homepage: homeOnly,
      siteSettings: homeOnly,
      legalPage: defineLocations({
        select: { title: 'title', slug: 'slug.current' },
        resolve: document => ({
          locations: document?.slug ? [{ title: document.title || 'Page légale', href: `/${document.slug}` }] : [],
        }),
      }),
    },
  },
}

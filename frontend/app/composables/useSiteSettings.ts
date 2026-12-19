import { settingsQuery } from '~/queries/settings'

/** Réglages du site (liens sociaux, pied de page). Une seule requête, partagée. */
export function useSiteSettings() {
  return useSanityQuery(settingsQuery)
}

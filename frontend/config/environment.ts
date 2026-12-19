/**
 * Seul endroit du code qui lit VERCEL_ENV. Un autre hébergeur fournirait la
 * même information ici. La variable est absente en local.
 */
const vercelEnvironment = process.env.VERCEL_ENV

const isProduction = vercelEnvironment === 'production'

export const environment = {
  isProduction,
  /**
   * Durée de l'ISR en secondes : filet de sécurité d'une heure en production
   * (le webhook revalide), une minute ailleurs, faute de webhook.
   */
  isrExpiration: isProduction ? 3600 : 60,
}

/** Identifiant du projet et jeu de données Sanity, lus au build. */
export const sanityProject = {
  projectId: process.env.NUXT_PUBLIC_SANITY_PROJECT_ID ?? '',
  dataset: process.env.NUXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-12-01',
}

/** Jeton partagé par la revalidation du cache et son contournement en aperçu. */
export const bypassToken = process.env.BYPASS_TOKEN ?? ''

/** Sans ces variables, un déploiement servirait un site vide : on l'arrête au build. */
const requiredOnDeploy = ['NUXT_PUBLIC_SANITY_PROJECT_ID']
/** Sans celle-ci, une publication dans Sanity ne mettrait pas les pages à jour. */
const requiredInProduction = ['BYPASS_TOKEN']
/** Longueur minimale exigée par l'hébergeur pour le jeton de contournement. */
const bypassTokenLength = 32

export function assertDeployVariables() {
  if (!vercelEnvironment) return

  const required = isProduction ? [...requiredOnDeploy, ...requiredInProduction] : requiredOnDeploy
  const missing = required.filter(name => !process.env[name])
  if (missing.length > 0) {
    throw new Error(`Variables d'environnement manquantes : ${missing.join(', ')}`)
  }
  if (bypassToken && bypassToken.length < bypassTokenLength) {
    throw new Error(`BYPASS_TOKEN doit compter au moins ${bypassTokenLength} caractères.`)
  }
}

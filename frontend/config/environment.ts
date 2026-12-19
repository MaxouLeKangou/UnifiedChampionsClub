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

/** Sans ces variables, un déploiement servirait un site vide : on l'arrête au build. */
const requiredOnDeploy = ['NUXT_PUBLIC_SANITY_PROJECT_ID']

export function assertDeployVariables() {
  if (!vercelEnvironment) return

  const missing = requiredOnDeploy.filter(name => !process.env[name])
  if (missing.length > 0) {
    throw new Error(`Variables d'environnement manquantes : ${missing.join(', ')}`)
  }
}

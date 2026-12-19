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

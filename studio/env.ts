/**
 * Identifiants du projet Sanity, lus dans studio/.env (voir .env.example).
 * Aucun identifiant n'est écrit en dur : le projet sera transféré au club.
 */
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? ''
export const dataset = process.env.SANITY_STUDIO_DATASET ?? 'production'

/**
 * Identifiants du projet Sanity, lus dans studio/.env (voir .env.example).
 * Aucun identifiant n'est écrit en dur : le projet sera transféré au club.
 */
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? ''
export const dataset = process.env.SANITY_STUDIO_DATASET ?? 'production'

/** Adresse du site affiché par l'aperçu : la production, ou le site local. */
export const previewUrl = process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:3000'

/** Version de l'API Sanity utilisée par le Studio et ses scripts. */
export const apiVersion = '2026-12-01'

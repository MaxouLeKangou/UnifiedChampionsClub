import { validatePreviewUrl } from '@sanity/preview-url-secret'

/** Réglages ajoutés par @nuxtjs/sanity quand l'aperçu est configuré. */
interface SanityRuntimeConfig {
  visualEditing?: { token: string, previewModeId: string }
}

/**
 * Active l'aperçu pour l'outil Presentation. Le secret de l'adresse est créé par
 * le Studio et vérifié auprès de Sanity : c'est la seule façon d'obtenir les
 * cookies d'aperçu.
 */
export default defineEventHandler(async (event) => {
  const { bypassToken, sanity } = useRuntimeConfig(event)
  const preview = (sanity as SanityRuntimeConfig).visualEditing
  if (!preview?.token || !bypassToken) {
    throw createError({ statusCode: 404, statusMessage: 'Preview unavailable' })
  }

  const client = useSanity().client.withConfig({ token: preview.token, useCdn: false, stega: false })
  const { isValid, redirectTo } = await validatePreviewUrl(client, getRequestURL(event).toString())
  if (!isValid) throw createError({ statusCode: 401, statusMessage: 'Invalid secret' })

  setPreviewCookies(event, { bypass: bypassToken, module: preview.previewModeId })
  return sendRedirect(event, localPath(redirectTo), 307)
})

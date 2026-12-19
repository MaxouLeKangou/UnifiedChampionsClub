import { isValidSignature, SIGNATURE_HEADER_NAME } from '@sanity/webhook'

import { pageSlugsQuery } from '../../app/queries/slugs'

interface WebhookBody {
  _type?: string
  slug?: string
}

/**
 * Webhook de Sanity : régénère les pages touchées par une publication. La
 * requête doit être signée avec le secret saisi dans Sanity.
 */
export default defineEventHandler(async (event) => {
  const { bypassToken, sanityWebhookSecret } = useRuntimeConfig(event)
  if (!bypassToken || !sanityWebhookSecret) {
    throw createError({ statusCode: 503, statusMessage: 'Revalidation not configured' })
  }

  const rawBody = await readRawBody(event) ?? ''
  const signature = getHeader(event, SIGNATURE_HEADER_NAME) ?? ''
  if (!await isValidSignature(rawBody, signature, sanityWebhookSecret)) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid signature' })
  }

  const { _type: documentType = '', slug } = JSON.parse(rawBody) as WebhookBody
  const slugs = await useSanity().client.withConfig({ stega: false }).fetch(pageSlugsQuery)
  const paths = withPayloads(pathsToRevalidate(documentType, slugs, slug))

  const failed = await revalidatePaths(getRequestURL(event).origin, paths, bypassToken)
  if (failed.length > 0) {
    // Une réponse en erreur fait réessayer Sanity.
    throw createError({ statusCode: 502, statusMessage: 'Revalidation incomplete', data: { failed } })
  }

  return { revalidated: paths }
})

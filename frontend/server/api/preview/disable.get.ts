/** Quitte l'aperçu et revient au contenu publié. */
export default defineEventHandler((event) => {
  deletePreviewCookies(event)
  return sendRedirect(event, localPath(getQuery(event).redirect), 307)
})

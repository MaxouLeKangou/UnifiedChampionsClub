import type { H3Event } from 'h3'

/**
 * Le Studio affiche le site dans un cadre venu d'un autre domaine : il faut
 * « SameSite=None ». En local, sans HTTPS, les cookies restent en « Lax ».
 */
const options = {
  httpOnly: true,
  path: '/',
  secure: !import.meta.dev,
  sameSite: import.meta.dev ? 'lax' : 'none',
} as const

export function setPreviewCookies(event: H3Event, values: { bypass: string, module: string }) {
  setCookie(event, previewCookies.bypass, values.bypass, options)
  setCookie(event, previewCookies.module, values.module, options)
}

export function deletePreviewCookies(event: H3Event) {
  deleteCookie(event, previewCookies.bypass, options)
  deleteCookie(event, previewCookies.module, options)
}

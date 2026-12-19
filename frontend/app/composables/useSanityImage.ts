import type { ImageField } from '~/types/content'

/** « background » reprend « --ink » : Sanity ne lit pas les variables CSS. */
const share = { width: 1200, height: 630, background: '0a0612' }

/** Format imposé : « cover » recadre, « contain » garde l'image entière. */
interface Frame {
  height: number
  fit: 'cover' | 'contain'
  bg?: string
}

/** Adresses et dimensions d'une image de Sanity, recadrage du Studio compris. */
export function useSanityImage() {
  const image = useImage()

  function url(field: ImageField & { asset: string }, width: number, frame?: Frame) {
    const options = { provider: 'sanity' as const, modifiers: frame }
    if (field.crop) {
      const { top = 0, bottom = 0, left = 0, right = 0 } = field.crop
      return image(field.asset, { width, crop: { top, bottom, left, right } }, options)
    }

    // Recadrée à un autre format, l'image garde son point d'intérêt.
    const { x, y } = field.hotspot ?? {}
    const focus = frame?.fit === 'cover' && x !== undefined && y !== undefined ? { crop: 'focalpoint', hotspot: { x, y } } : {}
    return image(field.asset, { width, ...focus }, options)
  }

  /** « null » quand aucune image n'est renseignée. */
  function sources(field: ImageField | null | undefined, widths: number[]) {
    if (!field?.asset) return null
    const dimensions = assetDimensions(field.asset, field.crop)
    if (!dimensions) return null

    const withAsset = { ...field, asset: field.asset }
    const available = usefulWidths(widths, dimensions.width)

    return {
      ...dimensions,
      src: url(withAsset, available.at(-1) ?? dimensions.width),
      srcset: available.map(width => `${url(withAsset, width)} ${width}w`).join(', '),
    }
  }

  /**
   * Image de partage, au format attendu par les réseaux sociaux. Un visuel en
   * hauteur serait décapité par un recadrage : il est montré entier.
   */
  function shareImage(field: ImageField | null | undefined) {
    if (!field?.asset) return undefined
    const dimensions = assetDimensions(field.asset, field.crop)
    const isTall = Boolean(dimensions && dimensions.height > dimensions.width)
    const frame: Frame = isTall
      ? { height: share.height, fit: 'contain', bg: share.background }
      : { height: share.height, fit: 'cover' }

    return url({ ...field, asset: field.asset }, share.width, frame)
  }

  return { sources, shareImage }
}

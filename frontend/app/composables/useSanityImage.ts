import type { ImageField } from '~/types/content'

/** Adresses et dimensions d'une image de Sanity, recadrage du Studio compris. */
export function useSanityImage() {
  const image = useImage()

  function url(field: ImageField & { asset: string }, width: number) {
    if (!field.crop) return image(field.asset, { width }, { provider: 'sanity' })

    const { top = 0, bottom = 0, left = 0, right = 0 } = field.crop
    return image(field.asset, { width, crop: { top, bottom, left, right } }, { provider: 'sanity' })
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

  return { sources }
}

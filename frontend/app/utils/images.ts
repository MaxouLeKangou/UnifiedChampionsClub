/** Dimensions et recadrage d'une image Sanity, lus dans son identifiant. */

interface Crop {
  top?: number
  bottom?: number
  left?: number
  right?: number
}

/** « image-<empreinte>-880x1546-webp » → { width: 880, height: 1546 } */
export function assetDimensions(asset: string, crop?: Crop | null) {
  const match = asset.match(/-(\d+)x(\d+)-\w+$/)
  if (!match) return null

  const width = Number(match[1]) * (1 - (crop?.left ?? 0) - (crop?.right ?? 0))
  const height = Number(match[2]) * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0))
  return { width: Math.round(width), height: Math.round(height) }
}

/** Largeurs à demander au CDN, sans jamais agrandir l'original. */
export function usefulWidths(widths: number[], sourceWidth: number) {
  return [...new Set(widths.map(width => Math.min(width, sourceWidth)))]
}

/** Point d'intérêt choisi dans le Studio, au format de « object-position ». */
export function focusPosition(hotspot?: { x?: number, y?: number } | null) {
  if (hotspot?.x === undefined || hotspot.y === undefined) return undefined
  return `${Math.round(hotspot.x * 100)}% ${Math.round(hotspot.y * 100)}%`
}

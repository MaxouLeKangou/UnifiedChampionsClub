/** « 1 équipe », « 3 équipes » : un compteur se calcule, il ne s'écrit pas. */
export function countLabel(count: number, singular: string) {
  return `${count} ${singular}${count > 1 ? 's' : ''}`
}

/** « 25 € », « 25,50 € » ; « XX € » tant que le prix n'est pas fixé. */
export function formatPrice(price: number | null | undefined) {
  if (price === null || price === undefined) return 'XX €'
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  }).format(price)
}

/** « S à XXL » : au-delà de deux tailles, seules les bornes sont écrites. */
export function formatSizes(sizes: string[]) {
  return sizes.length > 2 ? `${sizes[0]} à ${sizes.at(-1)}` : sizes.join(', ')
}

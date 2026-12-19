/** Libellés des produits, d'après les valeurs du Studio. */
import type { ProductContent } from '../types/content'

export const productStatuses: Record<ProductContent['status'], string> = {
  soon: 'Bientôt',
  preorder: 'Précommande',
  closed: 'Fermé',
}

/** Libellés des produits, d'après les valeurs du Studio. */
import type { Product } from '../types/content'

export const productStatuses: Record<Product['status'], string> = {
  soon: 'Bientôt',
  preorder: 'Précommande',
  closed: 'Fermé',
}

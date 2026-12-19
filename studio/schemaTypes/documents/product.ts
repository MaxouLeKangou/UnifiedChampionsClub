import { BasketIcon } from '@sanity/icons/Basket'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineArrayMember, defineField, defineType } from 'sanity'

import { imageField } from '../fields/image'
import { slugField } from '../fields/slug'

export const product = defineType({
  name: 'product',
  title: 'Produit',
  type: 'document',
  icon: BasketIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'product' }),
    defineField({ name: 'name', title: 'Nom', type: 'string', validation: rule => rule.required() }),
    slugField('name'),
    defineField({ name: 'subtitle', title: 'Précision', description: 'Exemple : « coton épais ».', type: 'string' }),
    defineField({
      name: 'sizes',
      title: 'Tailles',
      description: 'De la plus petite à la plus grande, ou une seule mention (« taille unique »).',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({ name: 'price', title: 'Prix (euros)', description: 'Vide : le site affiche « XX € ».', type: 'number', validation: rule => rule.positive().precision(2) }),
    imageField({ name: 'modelPhoto', title: 'Photo portée', description: '4:5, par exemple 720 × 900 px, fond neutre.' }),
    imageField({ name: 'detailPhoto', title: 'Photo de détail', description: '4:5, affichée au survol.', alt: false }),
    defineField({
      name: 'status',
      title: 'État',
      type: 'string',
      options: { list: [{ title: 'Bientôt', value: 'soon' }, { title: 'Précommande', value: 'preorder' }, { title: 'Fermé', value: 'closed' }], layout: 'radio' },
      initialValue: 'soon',
      validation: rule => rule.required(),
    }),
    defineField({ name: 'preorderClosesAt', title: 'Fin de la précommande', type: 'datetime', hidden: ({ document }) => document?.status !== 'preorder' }),
  ],
  preview: { select: { title: 'name', subtitle: 'subtitle', media: 'modelPhoto' } },
})

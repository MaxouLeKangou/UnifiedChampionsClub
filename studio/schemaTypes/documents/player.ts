import { UserIcon } from '@sanity/icons/User'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineField, defineType } from 'sanity'

import { imageField } from '../fields/image'

export const player = defineType({
  name: 'player',
  title: 'Joueur ou joueuse',
  type: 'document',
  icon: UserIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'player' }),
    defineField({
      name: 'imageConsent',
      title: 'Accord écrit obtenu pour publier son image',
      description: 'Obligatoire : sans accord écrit, la fiche ne peut pas être publiée.',
      type: 'boolean',
      initialValue: false,
      validation: rule => rule.custom(value => value === true || 'L’accord écrit est obligatoire pour publier.'),
    }),
    defineField({ name: 'nickname', title: 'Pseudo', description: 'Jamais le nom civil.', type: 'string', validation: rule => rule.required() }),
    defineField({ name: 'role', title: 'Rôle dans l’équipe', type: 'string' }),
    imageField({ name: 'portrait', title: 'Portrait', description: '600 × 760 px.' }),
    defineField({ name: 'squad', title: 'Équipe', type: 'reference', to: [{ type: 'squad' }], validation: rule => rule.required() }),
  ],
  preview: {
    select: { title: 'nickname', subtitle: 'role', media: 'portrait' },
  },
})

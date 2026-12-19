import { UsersIcon } from '@sanity/icons/Users'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineField, defineType } from 'sanity'

import { slugField } from '../fields/slug'

export const squad = defineType({
  name: 'squad',
  title: 'Équipe',
  type: 'document',
  icon: UsersIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'squad' }),
    defineField({ name: 'game', title: 'Jeu', type: 'reference', to: [{ type: 'game' }], validation: rule => rule.required() }),
    defineField({ name: 'prefix', title: 'Préfixe', type: 'string', initialValue: 'UC' }),
    defineField({ name: 'name', title: 'Nom', description: 'Un mot du jeu, par exemple « Spike ».', type: 'string', validation: rule => rule.required() }),
    slugField('name'),
    defineField({ name: 'level', title: 'Niveau affiché', description: 'Exemple : « Compétition universitaire ».', type: 'string' }),
  ],
  preview: {
    select: { prefix: 'prefix', name: 'name', game: 'game.name' },
    prepare: ({ prefix, name, game }) => ({ title: [prefix, name].filter(Boolean).join(' '), subtitle: game }),
  },
})

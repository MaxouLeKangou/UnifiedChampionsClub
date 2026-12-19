import { CalendarIcon } from '@sanity/icons/Calendar'
import { defineField, defineType } from 'sanity'

export const match = defineType({
  name: 'match',
  title: 'Rencontre',
  type: 'document',
  icon: CalendarIcon,
  orderings: [{ name: 'startsAtAsc', title: 'Date', by: [{ field: 'startsAt', direction: 'asc' }] }],
  fields: [
    defineField({ name: 'startsAt', title: 'Date et heure', type: 'datetime', validation: rule => rule.required() }),
    defineField({ name: 'squad', title: 'Équipe', type: 'reference', to: [{ type: 'squad' }], validation: rule => rule.required() }),
    defineField({ name: 'opponent', title: 'Adversaire', type: 'string', validation: rule => rule.required() }),
    defineField({ name: 'streamUrl', title: 'Lien de la diffusion', description: 'Facultatif : sinon la chaîne Twitch du club.', type: 'url' }),
  ],
  preview: {
    select: { opponent: 'opponent', squad: 'squad.name', startsAt: 'startsAt' },
    prepare: ({ opponent, squad, startsAt }) => ({
      title: `${squad ?? '?'} vs. ${opponent ?? '?'}`,
      subtitle: startsAt ? new Date(startsAt).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }) : '',
    }),
  },
})

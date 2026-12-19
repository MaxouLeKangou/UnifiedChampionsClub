import { BellIcon } from '@sanity/icons/Bell'
import { defineField, defineType } from 'sanity'

export const news = defineType({
  name: 'news',
  title: 'Actu',
  type: 'document',
  icon: BellIcon,
  orderings: [{ name: 'publishedAtDesc', title: 'Publication', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      description: 'À la une : deux lignes au plus, un mot par ligne (« Candidatures » puis « ouvertes »).',
      type: 'text',
      rows: 2,
      validation: rule => [
        rule.required(),
        rule.custom((value, context) => {
          if (!context.document?.featured) return true
          return (value?.trim().split(/\s+/).length ?? 0) <= 2 || 'À la une, deux mots au plus pour rester lisible.'
        }).warning(),
      ],
    }),
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          { title: 'Candidatures', value: 'applications' },
          { title: 'Tournoi', value: 'tournament' },
          { title: 'Événement', value: 'event' },
          { title: 'Portes ouvertes', value: 'openDay' },
          { title: 'Résultat', value: 'result' },
        ],
      },
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Statut',
      description: 'Une actu « terminée » disparaît du site.',
      type: 'string',
      options: {
        list: [
          { title: 'Ouvert', value: 'open' },
          { title: 'Inscriptions', value: 'registration' },
          { title: 'À venir', value: 'upcoming' },
          { title: 'Terminé', value: 'finished' },
        ],
      },
      initialValue: 'upcoming',
      validation: rule => rule.required(),
    }),
    defineField({ name: 'eventDate', title: 'Date de l’événement', type: 'date' }),
    defineField({ name: 'deadline', title: 'Date limite', description: 'Affiche « Jusqu’au … ».', type: 'date' }),
    defineField({ name: 'summary', title: 'Résumé', type: 'text', rows: 4 }),
    defineField({ name: 'handTag', title: 'Tag à la main', description: 'À la une seulement, par exemple « on recrute ! ».', type: 'string' }),
    defineField({ name: 'ctaLabel', title: 'Texte du bouton', type: 'string' }),
    defineField({ name: 'ctaUrl', title: 'Lien', type: 'url' }),
    defineField({ name: 'featured', title: 'À la une', type: 'boolean', initialValue: false }),
    defineField({ name: 'publishedAt', title: 'Date de publication', type: 'datetime', initialValue: () => new Date().toISOString(), validation: rule => rule.required() }),
    defineField({ name: 'expiresAt', title: 'Expiration', description: 'Après cette date, l’actu disparaît.', type: 'datetime' }),
  ],
  preview: {
    select: { title: 'title', kind: 'kind', featured: 'featured' },
    prepare: ({ title, kind, featured }) => ({ title, subtitle: [featured ? 'À la une' : null, kind].filter(Boolean).join(' · ') }),
  },
})

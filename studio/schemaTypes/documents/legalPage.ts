import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const legalPage = defineType({
  name: 'legalPage',
  title: 'Page légale',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: 'title', title: 'Titre', type: 'string', validation: rule => rule.required() }),
    defineField({
      name: 'slug',
      title: 'Adresse de la page',
      type: 'slug',
      readOnly: true,
      description: 'legal (mentions légales), privacy (confidentialité) ou terms (conditions de vente).',
      validation: rule => rule.required(),
    }),
    defineField({ name: 'body', title: 'Texte', type: 'array', of: [defineArrayMember({ type: 'block' })] }),
    defineField({ name: 'updatedAt', title: 'Dernière mise à jour', type: 'date', validation: rule => rule.required() }),
  ],
  preview: { select: { title: 'title', subtitle: 'slug.current' } },
})

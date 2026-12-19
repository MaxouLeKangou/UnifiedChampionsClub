import { defineField } from 'sanity'

/** Titre à deux voix : un mot en lettres condensées, un accent en serif fin. */
export function headingFields(examples: { title: string, accent: string }) {
  return [
    defineField({
      name: 'title',
      title: 'Titre (lettres condensées)',
      description: `Exemple : « ${examples.title} ».`,
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'accent',
      title: 'Accent (serif fin)',
      description: `Exemple : « ${examples.accent} ».`,
      type: 'string',
    }),
  ]
}

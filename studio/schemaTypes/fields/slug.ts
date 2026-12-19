import { defineField } from 'sanity'

import { apiVersion } from '../../env'

/**
 * Adresse d'une page. Une fois le document publié, la changer casserait les
 * liens : la publication est alors refusée.
 */
export function slugField(source: string) {
  return defineField({
    name: 'slug',
    title: 'Adresse de la page',
    description: 'Générée depuis le nom. Ne plus la modifier après la première publication.',
    type: 'slug',
    options: { source, maxLength: 64 },
    validation: rule =>
      rule.required().custom(async (value, context) => {
        const id = context.document?._id?.replace(/^drafts\./, '')
        if (!id || !value?.current) return true
        const published = await context
          .getClient({ apiVersion })
          .fetch<string | null>('*[_id == $id][0].slug.current', { id })
        if (published && published !== value.current) {
          return `L’adresse publiée est « ${published} » : la changer casserait les liens.`
        }
        return /^[a-z0-9-]+$/.test(value.current) || 'Minuscules, chiffres et tirets seulement.'
      }),
  })
}

import { defineField, type ImageRule } from 'sanity'

interface ImageFieldOptions {
  name: string
  title: string
  description?: string
  group?: string
  /** Texte alternatif obligatoire ; à retirer pour un visuel purement décoratif. */
  alt?: boolean
  /** Recadrage et point d'intérêt ; désactivés pour les calques superposés. */
  crop?: boolean
  required?: boolean
  /** Images avec transparence : WebP ou PNG, jamais JPEG. */
  transparent?: boolean
}

export function imageField({
  name,
  title,
  description,
  group,
  alt = true,
  crop = true,
  required = false,
  transparent = false,
}: ImageFieldOptions) {
  return defineField({
    name,
    title,
    description,
    group,
    type: 'image',
    options: {
      hotspot: crop,
      accept: transparent ? 'image/webp,image/png' : 'image/*',
    },
    fields: alt
      ? [
          defineField({
            name: 'alt',
            title: 'Texte alternatif',
            description: 'Décris l’image pour les personnes qui ne la voient pas.',
            type: 'string',
            validation: rule =>
              rule.custom((value, context) => {
                const parent = context.parent as { asset?: unknown } | undefined
                return parent?.asset && !value ? 'Texte alternatif obligatoire.' : true
              }),
          }),
        ]
      : [],
    validation: required ? (rule: ImageRule) => rule.required() : undefined,
  })
}

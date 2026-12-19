import { PlayIcon } from '@sanity/icons/Play'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineField, defineType } from 'sanity'

import { apiVersion } from '../../env'
import { imageField } from '../fields/image'
import { slugField } from '../fields/slug'

const layerHint = {
  bg: 'Décor, en niveaux sombres. 880 × 1356 px.',
  bgc: 'Décor en couleur, révélé au survol. 880 × 1356 px.',
  mid: 'Plan intermédiaire, avec transparence. 880 × 1356 px.',
  fg: 'Sujet détouré, avec transparence. 880 × 1546 px.',
  fgc: 'Sujet détouré en couleur, révélé au survol. 880 × 1546 px.',
}

/** Calques superposés au pixel près : ni recadrage ni point d'intérêt. */
function layerFields({ required, withMid }: { required: boolean, withMid: boolean }) {
  const layer = (name: keyof typeof layerHint, title: string, options: { alt?: boolean, transparent?: boolean }) =>
    imageField({
      name,
      title,
      description: layerHint[name],
      alt: options.alt ?? false,
      transparent: options.transparent,
      crop: false,
      required: required && (name !== 'mid' || withMid),
    })
  return [
    layer('bg', 'Décor', {}),
    layer('bgc', 'Décor en couleur', {}),
    layer('mid', withMid ? 'Plan intermédiaire' : 'Plan intermédiaire (facultatif)', { transparent: true }),
    layer('fg', 'Sujet', { alt: true, transparent: true }),
    layer('fgc', 'Sujet en couleur', { transparent: true }),
  ]
}

export const game = defineType({
  name: 'game',
  title: 'Jeu',
  type: 'document',
  icon: PlayIcon,
  orderings: [orderRankOrdering],
  groups: [
    { name: 'identity', title: 'Identité', default: true },
    { name: 'layers', title: 'Calques de la carte' },
    { name: 'page', title: 'Page du jeu' },
    { name: 'layout', title: 'Placement' },
  ],
  fields: [
    orderRankField({ type: 'game' }),
    defineField({ name: 'name', title: 'Nom du jeu', type: 'string', group: 'identity', validation: rule => rule.required() }),
    { ...slugField('name'), group: 'identity' },
    defineField({ name: 'verticalWord', title: 'Mot vertical', description: 'Un mot court, par exemple « League ».', type: 'string', group: 'identity', validation: rule => rule.required().max(12) }),
    defineField({ name: 'handTag', title: 'Tag à la main', description: 'Une expression du jeu, par exemple « pentakill ! ».', type: 'string', group: 'identity', validation: rule => rule.max(20) }),
    defineField({
      name: 'tone',
      title: 'Tonalité',
      type: 'string',
      group: 'identity',
      options: { list: [{ title: 'Sombre', value: 'dark' }, { title: 'Violet', value: 'hot' }, { title: 'Clair', value: 'paper' }], layout: 'radio' },
      initialValue: 'dark',
    }),
    defineField({
      name: 'isConcept',
      title: 'Visuel provisoire',
      description: 'Affiche « Concept · visuel à produire » tant que le visuel définitif n’existe pas.',
      type: 'boolean',
      group: 'identity',
      initialValue: true,
    }),
    defineField({
      name: 'layers',
      title: 'Calques',
      type: 'object',
      group: 'layers',
      fields: [
        defineField({ name: 'desktop', title: 'Version bureau', type: 'object', options: { collapsible: true }, fields: layerFields({ required: true, withMid: true }) }),
        defineField({ name: 'mobile', title: 'Version mobile (cadrage portrait)', type: 'object', options: { collapsible: true }, fields: layerFields({ required: true, withMid: false }) }),
      ],
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'keyVisual',
      title: 'Visuel principal de la page',
      type: 'object',
      group: 'page',
      fields: [
        imageField({ name: 'desktop', title: 'Bureau', description: '880 × 1356 px.', alt: false, required: true }),
        imageField({ name: 'mobile', title: 'Mobile', description: 'Facultatif : sinon la version bureau.', alt: false }),
        defineField({ name: 'alt', title: 'Texte alternatif', description: 'Exemple : « Jett, agente de Valorant ».', type: 'string', validation: rule => rule.required() }),
      ],
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'sceneImage',
      title: 'Décor flouté de la page',
      description: 'Facultatif : sinon le décor de la carte.',
      type: 'object',
      group: 'page',
      fields: [
        imageField({ name: 'desktop', title: 'Bureau', alt: false }),
        imageField({ name: 'mobile', title: 'Mobile', alt: false }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'Partage',
      type: 'object',
      group: 'page',
      fields: [imageField({ name: 'ogImage', title: 'Image de partage', description: '1200 × 630 px.' })],
    }),
    defineField({
      name: 'wordSide',
      title: 'Côté du mot vertical',
      type: 'string',
      group: 'layout',
      options: { list: [{ title: 'Gauche', value: 'left' }, { title: 'Droite', value: 'right' }], layout: 'radio' },
      initialValue: 'right',
    }),
    defineField({
      name: 'wordScale',
      title: 'Taille du mot vertical',
      description: 'En pourcentage de la largeur de la carte. Plus le mot est long, plus il faut réduire.',
      type: 'number',
      group: 'layout',
      initialValue: 28,
      validation: rule => rule.min(12).max(40),
    }),
    defineField({
      name: 'tagPosition',
      title: 'Place du tag à la main',
      type: 'string',
      group: 'layout',
      options: {
        list: [
          { title: 'En haut à gauche', value: 'topLeft' },
          { title: 'En haut à droite', value: 'topRight' },
          { title: 'Au milieu à gauche', value: 'middleLeft' },
          { title: 'Au milieu à droite', value: 'middleRight' },
        ],
      },
      initialValue: 'topLeft',
    }),
    defineField({
      name: 'keyArtFocus',
      title: 'Cadrage du visuel principal',
      description: 'Point à garder visible, en pourcentage (0 = gauche ou haut, 100 = droite ou bas).',
      type: 'object',
      group: 'layout',
      options: { columns: 2 },
      fields: [
        defineField({ name: 'x', title: 'Horizontal', type: 'number', initialValue: 50, validation: rule => rule.min(0).max(100) }),
        defineField({ name: 'y', title: 'Vertical', type: 'number', initialValue: 50, validation: rule => rule.min(0).max(100) }),
      ],
    }),
  ],
  // Un jeu sans équipe peut être publié, mais le Studio le signale.
  validation: rule =>
    rule.custom(async (_value, context) => {
      const id = context.document?._id?.replace(/^drafts\./, '')
      if (!id) return true
      const squads = await context
        .getClient({ apiVersion })
        .fetch<number>('count(*[_type == "squad" && game._ref == $id])', { id })
      return squads > 0 || 'Aucune équipe n’est rattachée à ce jeu.'
    }).warning(),
  preview: { select: { title: 'name', media: 'layers.desktop.fg' } },
})

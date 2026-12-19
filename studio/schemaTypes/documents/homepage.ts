import { HomeIcon } from '@sanity/icons/Home'
import { defineArrayMember, defineField, defineType } from 'sanity'

import { headingFields } from '../fields/heading'
import { imageField } from '../fields/image'

export const sectionChoices = [
  { title: 'Les actus', value: 'news' },
  { title: 'Les équipes', value: 'teams' },
  { title: 'La boutique', value: 'shop' },
  { title: 'Game day', value: 'gameDay' },
  { title: 'Le club', value: 'club' },
  { title: 'Rejoindre', value: 'join' },
]

const statIcons = [
  { title: 'Toque (études)', value: 'academic-cap' },
  { title: 'Calendrier', value: 'calendar-days' },
  { title: 'Carrés (jeux)', value: 'squares-2x2' },
  { title: 'Trophée', value: 'trophy' },
  { title: 'Groupe', value: 'user-group' },
]

const noteField = defineField({
  name: 'note',
  title: 'Note sous le titre',
  description: 'Facultative. Sert aujourd’hui à signaler les visuels et textes provisoires.',
  type: 'text',
  rows: 3,
})

export const homepage = defineType({
  name: 'homepage',
  title: 'Accueil',
  type: 'document',
  icon: HomeIcon,
  groups: [
    { name: 'hero', title: 'En-tête', default: true },
    { name: 'sections', title: 'Sections' },
    { name: 'club', title: 'Le club' },
    { name: 'order', title: 'Ordre' },
  ],
  fields: [
    defineField({
      name: 'hero',
      title: 'En-tête',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({ name: 'wallWord', title: 'Mot géant', description: 'Un seul mot, par exemple « Champions ».', type: 'string', validation: rule => rule.required().max(12) }),
        defineField({ name: 'title', title: 'Titre, première ligne', description: 'Exemple : « United ».', type: 'string', validation: rule => rule.required() }),
        defineField({ name: 'accent', title: 'Mot en serif fin', description: 'Exemple : « to ».', type: 'string' }),
        defineField({ name: 'titleEnd', title: 'Fin du titre', description: 'Exemple : « win ».', type: 'string' }),
        defineField({ name: 'handTag', title: 'Tag à la main', description: 'Exemple : « game time ».', type: 'string' }),
        imageField({ name: 'image', title: 'Photo (bureau)', description: '1600 × 1065 px.' }),
        imageField({ name: 'imageMobile', title: 'Photo (mobile)', description: '800 × 852 px, cadrage portrait.' }),
        defineField({
          name: 'bandWords',
          title: 'Mots du bandeau',
          description: 'Les noms des jeux sont ajoutés automatiquement à la suite.',
          type: 'array',
          of: [defineArrayMember({ type: 'string' })],
        }),
      ],
    }),
    defineField({
      name: 'newsSection',
      title: 'Section « Les actus »',
      type: 'object',
      group: 'sections',
      options: { collapsible: true, collapsed: true },
      fields: [
        ...headingFields({ title: 'actus', accent: 'Les' }),
        defineField({ name: 'subtitle', title: 'Sous-titre', type: 'string' }),
        noteField,
      ],
    }),
    defineField({
      name: 'teamsHeading',
      title: 'Titre « Les équipes »',
      type: 'object',
      group: 'sections',
      options: { collapsible: true, collapsed: true },
      fields: headingFields({ title: 'équipes', accent: 'Les' }),
    }),
    defineField({
      name: 'teamsSubtitle',
      title: 'Sous-titre des équipes',
      description: 'Ne pas y écrire le nombre de jeux : il peut changer.',
      type: 'string',
      group: 'sections',
    }),
    defineField({ name: 'teamsNote', title: 'Note sur les équipes', type: 'text', rows: 3, group: 'sections' }),
    defineField({
      name: 'shopSection',
      title: 'Section « La boutique »',
      type: 'object',
      group: 'sections',
      options: { collapsible: true, collapsed: true },
      fields: [
        ...headingFields({ title: 'boutique', accent: 'La' }),
        defineField({ name: 'subtitle', title: 'Sous-titre', type: 'string' }),
        noteField,
        defineField({ name: 'announcement', title: 'Annonce d’ouverture', description: 'Suit la date d’ouverture. Exemple : « maillots, hoodies, goodies ».', type: 'string' }),
      ],
    }),
    defineField({
      name: 'gameDay',
      title: 'Section « Game day »',
      type: 'object',
      group: 'sections',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'title', title: 'Titre', description: 'Un mot par ligne, par exemple « Game day ».', type: 'string', validation: rule => rule.required() }),
        defineField({ name: 'tagline', title: 'Accroche', type: 'string' }),
        defineField({ name: 'handTag', title: 'Tag à la main', type: 'string' }),
        imageField({ name: 'image', title: 'Photo', description: '905 × 915 px, fond transparent.', transparent: true }),
      ],
    }),
    defineField({
      name: 'club',
      title: 'Section « Le club »',
      type: 'object',
      group: 'club',
      fields: [
        ...headingFields({ title: 'Étudiants', accent: 'd’abord.' }),
        defineField({ name: 'paragraphs', title: 'Texte', type: 'array', of: [defineArrayMember({ type: 'text', rows: 3 })] }),
        imageField({ name: 'image', title: 'Photo', description: '4:5, par exemple 800 × 1000 px.' }),
        defineField({ name: 'caption', title: 'Légende à la main', type: 'string' }),
      ],
    }),
    defineField({
      name: 'stats',
      title: 'Chiffres clés',
      type: 'array',
      group: 'club',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'stat',
          fields: [
            defineField({
              name: 'source',
              title: 'Origine du chiffre',
              type: 'string',
              options: { list: [{ title: 'Saisi ci-dessous', value: 'manual' }, { title: 'Nombre de jeux (calculé)', value: 'gameCount' }], layout: 'radio' },
              initialValue: 'manual',
            }),
            defineField({
              name: 'value',
              title: 'Chiffre',
              type: 'string',
              hidden: ({ parent }) => parent?.source === 'gameCount',
            }),
            defineField({ name: 'label', title: 'Légende', type: 'string', validation: rule => rule.required() }),
            defineField({ name: 'icon', title: 'Icône', type: 'string', options: { list: statIcons }, initialValue: 'trophy' }),
          ],
          preview: { select: { title: 'value', subtitle: 'label' } },
        }),
      ],
      validation: rule => rule.max(3),
    }),
    defineField({
      name: 'join',
      title: 'Section « Rejoindre »',
      type: 'object',
      group: 'sections',
      options: { collapsible: true, collapsed: true },
      fields: [
        ...headingFields({ title: 'Rejoins', accent: 'le club' }),
        defineField({ name: 'text', title: 'Texte', type: 'text', rows: 2 }),
        defineField({ name: 'handTag', title: 'Tag à la main', type: 'string' }),
      ],
    }),
    defineField({
      name: 'sectionOrder',
      title: 'Ordre des sections',
      description: 'Une section retirée de la liste n’est plus affichée.',
      type: 'array',
      group: 'order',
      of: [defineArrayMember({ type: 'string', options: { list: sectionChoices } })],
      validation: rule => rule.unique(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Accueil' }) },
})

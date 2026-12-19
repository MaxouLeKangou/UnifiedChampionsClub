import { CogIcon } from '@sanity/icons/Cog'
import { defineArrayMember, defineField, defineType } from 'sanity'

import { imageField } from '../fields/image'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Réglages du site',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'links', title: 'Liens', default: true },
    { name: 'footer', title: 'Pied de page' },
    { name: 'shop', title: 'Boutique' },
    { name: 'seo', title: 'Référencement' },
  ],
  fields: [
    defineField({ name: 'discordUrl', title: 'Invitation Discord', type: 'url', group: 'links', validation: rule => rule.required() }),
    defineField({ name: 'twitchUrl', title: 'Chaîne Twitch', type: 'url', group: 'links' }),
    defineField({ name: 'instagramUrl', title: 'Compte Instagram', type: 'url', group: 'links' }),
    defineField({ name: 'xUrl', title: 'Compte X', type: 'url', group: 'links' }),
    defineField({
      name: 'contactEmail',
      title: 'E-mail de contact',
      description: 'Affiché dans les mentions légales.',
      type: 'string',
      group: 'links',
      validation: rule => rule.email(),
    }),
    defineField({ name: 'footerText', title: 'Texte du pied de page', type: 'text', rows: 3, group: 'footer' }),
    defineField({
      name: 'footerCredits',
      title: 'Crédits en bas de page',
      description: 'Crédits des visuels et mentions provisoires.',
      type: 'text',
      rows: 3,
      group: 'footer',
    }),
    defineField({
      name: 'shopOpeningDate',
      title: 'Date d’ouverture de la boutique',
      description: 'Laisser vide tant qu’elle n’est pas connue.',
      type: 'date',
      group: 'shop',
    }),
    defineField({
      name: 'shop',
      title: 'Livraison et retrait',
      type: 'object',
      group: 'shop',
      fields: [
        defineField({ name: 'pickupEnabled', title: 'Retrait sur place proposé', type: 'boolean', initialValue: true }),
        defineField({ name: 'pickupLabel', title: 'Libellé du retrait', type: 'string' }),
        defineField({ name: 'shippingEnabled', title: 'Envoi postal proposé', type: 'boolean', initialValue: false }),
        defineField({ name: 'shippingPrice', title: 'Frais d’envoi (euros)', type: 'number', validation: rule => rule.min(0).precision(2) }),
        defineField({
          name: 'shippingCountries',
          title: 'Pays livrés',
          description: 'Codes à deux lettres, par exemple FR, BE, CH.',
          type: 'array',
          of: [defineArrayMember({ type: 'string', validation: rule => rule.uppercase().length(2) })],
        }),
        defineField({ name: 'expectedDelivery', title: 'Livraison prévue', description: 'Exemple : « mi-mars 2027 ».', type: 'string' }),
      ],
    }),
    defineField({
      name: 'defaultSeo',
      title: 'Partage et moteurs de recherche',
      type: 'object',
      group: 'seo',
      fields: [
        defineField({ name: 'title', title: 'Titre du site', type: 'string', validation: rule => rule.max(70) }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 3, validation: rule => rule.max(170) }),
        imageField({ name: 'ogImage', title: 'Image de partage', description: '1200 × 630 px.' }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Réglages du site' }) },
})

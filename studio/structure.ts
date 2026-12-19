import { BasketIcon } from '@sanity/icons/Basket'
import { BellIcon } from '@sanity/icons/Bell'
import { CalendarIcon } from '@sanity/icons/Calendar'
import { CogIcon } from '@sanity/icons/Cog'
import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { HomeIcon } from '@sanity/icons/Home'
import { PlayIcon } from '@sanity/icons/Play'
import { UserIcon } from '@sanity/icons/User'
import { UsersIcon } from '@sanity/icons/Users'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'
import type { StructureResolver } from 'sanity/structure'

/** Documents uniques : un seul exemplaire, ni création ni suppression. */
export const singletonTypes = new Set(['siteSettings', 'homepage'])

/** Les pages légales ont un identifiant fixe, une par adresse. */
const legalPages = [
  { id: 'legalPage-legal', title: 'Mentions légales' },
  { id: 'legalPage-privacy', title: 'Politique de confidentialité' },
  { id: 'legalPage-terms', title: 'Conditions de vente' },
]

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Contenu')
    .items([
      S.listItem().title('Accueil').icon(HomeIcon).child(S.document().schemaType('homepage').documentId('homepage')),
      S.listItem().title('Réglages du site').icon(CogIcon).child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.divider(),
      S.listItem()
        .title('Équipes')
        .icon(UsersIcon)
        .child(
          S.list()
            .title('Équipes')
            .items([
              orderableDocumentListDeskItem({ type: 'game', title: 'Jeux', icon: PlayIcon, S, context }),
              orderableDocumentListDeskItem({ type: 'squad', title: 'Équipes', icon: UsersIcon, S, context }),
              orderableDocumentListDeskItem({ type: 'player', title: 'Joueurs et joueuses', icon: UserIcon, S, context }),
              S.documentTypeListItem('match').title('Rencontres').icon(CalendarIcon),
            ]),
        ),
      S.documentTypeListItem('news').title('Actus').icon(BellIcon),
      S.listItem()
        .title('Boutique')
        .icon(BasketIcon)
        .child(S.list().title('Boutique').items([orderableDocumentListDeskItem({ type: 'product', title: 'Produits', S, context })])),
      S.listItem()
        .title('Pages légales')
        .icon(DocumentTextIcon)
        .child(
          S.list()
            .title('Pages légales')
            .items(
              legalPages.map(page =>
                S.listItem().title(page.title).id(page.id).child(S.document().schemaType('legalPage').documentId(page.id)),
              ),
            ),
        ),
    ])

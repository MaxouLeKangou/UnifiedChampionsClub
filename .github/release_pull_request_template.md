## Publication en production

<!-- PR staging vers main. Ouverture : gh pr create --base main --head staging -->
<!-- Fusion : « Create a merge commit » (ni rebase, ni squash). -->

## Contenu de la version

<!-- Les PR fusionnées dans staging depuis la dernière publication. -->

-

## Avant la publication

- [ ] Le déploiement de staging est à jour et sans erreur
- [ ] `pnpm testE2e` passe contre staging (`BASE_URL` = URL de staging)
- [ ] Landing, une page de jeu et menu mobile vérifiés à 390 et 1440 px
- [ ] Mentions légales : [ ] fictives (site non public) / [ ] officielles (obligatoire avant la bascule du domaine)
- [ ] `/shop/**` toujours désactivé (`NUXT_PUBLIC_SHOP_ENABLED` absent ou `false` en production)
- [ ] Variables d'environnement de production à jour
- [ ] Changement de schéma Sanity : additif seulement, `pnpm studioDeploy` à lancer après la fusion

## Après la publication

- [ ] Aperçu Sanity vérifié sur la production : un brouillon apparaît dans Presentation et reste invisible sans le cookie
- [ ] Une publication de contenu met la page à jour (webhook)

## Retour arrière

<!-- Restaurer le déploiement de production précédent dans Vercel, ou ouvrir une PR de revert vers staging. -->

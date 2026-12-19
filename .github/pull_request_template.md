## Contexte

<!-- Pourquoi cette PR ? Lien vers l'issue : Closes #… -->
<!-- Cette PR cible `staging`. Jamais `main` : la publication se fait par une PR staging vers main. -->

## Changements

-

## Comment tester

1.

## Captures (avant / après)

<!-- 390 px et 1440 px. -->

## Points d'attention

<!-- Choix discutables, dette laissée volontairement, ce qui n'est pas dans cette PR. -->

## Vérifications

- [ ] `pnpm lint`, `pnpm typecheck` et `pnpm test` passent (le build est fait par Vercel sur staging)
- [ ] Commits conformes : Conventional Commits en français, logiques, un sujet par commit
- [ ] Rendu vérifié à 390, 820 et 1440 px, sans défilement horizontal
- [ ] Aucun mot coupé dans les titres
- [ ] Clavier : focus visible, ordre logique
- [ ] `prefers-reduced-motion` : pas d'animation, contenu visible
- [ ] Nommage conforme (anglais, camelCase), pas de duplication, logique sortie des composants
- [ ] Aperçu Sanity : si la PR touche à l'aperçu, testé en local (il n'existe qu'en production)
- [ ] Aucune valeur de couleur, d'espacement ou de police en dur

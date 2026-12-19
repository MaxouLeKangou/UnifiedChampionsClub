# Unified Champions Club : site web

Site vitrine du Unified Champions Club (UCC), le club esport de l'université Marie et Louis Pasteur (Franche-Comté).

- `frontend/` : le site, en Nuxt 4 rendu côté serveur ;
- `studio/` : le Sanity Studio, où le club modifie son contenu.

## Prérequis

- Node 26 (voir `.nvmrc`)
- pnpm (la version exacte est lue dans `packageManager`)

## Démarrer

```bash
pnpm install
cp frontend/.env.example frontend/.env
cp studio/.env.example studio/.env
pnpm dev         # le site, sur http://localhost:3000
pnpm studioDev   # le Studio, sur http://localhost:3333
```

## Commandes

| Commande | Rôle |
|---|---|
| `pnpm lint` | ESLint sur les deux paquets |
| `pnpm typecheck` | vérification des types |
| `pnpm test` | tests unitaires (Vitest) |
| `pnpm testE2e` | parcours Playwright, lancés à la main |
| `pnpm newBranch feat/mon-sujet` | branche à jour depuis `staging` |
| `pnpm studioDeploy` | publie le Studio (depuis `main`) |

## Contenu (Sanity)

Les textes et les images du site vivent dans Sanity, pas dans le dépôt. L'identifiant du projet se trouve sur [sanity.io/manage](https://www.sanity.io/manage) et se renseigne dans les deux fichiers `.env`.

| Commande | Rôle |
|---|---|
| `pnpm typegen` | régénère les types des requêtes après un changement de schéma ou de requête |
| `pnpm --filter studio run seed --assets <dossier>` | remplit un jeu de données vide avec du contenu d'exemple |

Le jeu de données est partagé par tous les environnements : publier dans le Studio modifie le site en ligne. Les changements de schéma sont donc additifs. Avant un changement important, exporter le contenu (`sanity dataset export`) et garder l'archive hors du dépôt.

La commande `seed` remplace les documents d'exemple : ne pas la lancer sur un contenu déjà modifié par le club.

### Mise à jour du site après une publication

Les pages sont mises en cache (une heure en production). Un webhook Sanity les régénère dès la publication. À créer dans [sanity.io/manage](https://www.sanity.io/manage), API puis Webhooks :

| Réglage | Valeur |
|---|---|
| URL | `https://<domaine du site>/api/revalidate` |
| Jeu de données | `production` |
| Déclencheurs | création, modification, suppression |
| Filtre | `_type in ["game","squad","player","match","news","product","legalPage","siteSettings","homepage"]` |
| Projection | `{_type, "slug": slug.current}` |
| Méthode | `POST`, sans les brouillons |
| Secret | la valeur de `NUXT_SANITY_WEBHOOK_SECRET` |

L'hébergeur doit connaître `BYPASS_TOKEN` (32 caractères au moins).

### Aperçu des brouillons

L'outil « Aperçu » du Studio affiche le site avec les modifications non publiées. Il n'existe qu'en production, et en local pour le développer.

En production :

1. créer un jeton Sanity de rôle « Viewer » et le mettre dans `NUXT_SANITY_VISUAL_EDITING_TOKEN` ;
2. renseigner `NUXT_PUBLIC_SANITY_VISUAL_EDITING_STUDIO_URL` (adresse du Studio) et `BYPASS_TOKEN` ;
3. autoriser le domaine du site dans les origines CORS du projet Sanity, avec identifiants ;
4. mettre `SANITY_STUDIO_PREVIEW_URL` (adresse du site) dans `studio/.env`, puis `pnpm studioDeploy`.

En local : les mêmes variables dans `frontend/.env`, avec `http://localhost:3333` pour le Studio, puis `pnpm dev` et `pnpm studioDev`.

Sans les trois variables, l'aperçu est désactivé et le site se comporte normalement.

## Mise en ligne (Vercel)

Réglages du projet : **Root Directory** `frontend`, branche de production `main`, Node 26 (sinon la LTS la plus récente proposée), domaine de préproduction sur la branche `staging`. Activer Web Analytics dans le projet : la mesure ne tourne qu'en production.

| Variable | Production | Preview (staging et PR) |
|---|---|---|
| `NUXT_PUBLIC_SANITY_PROJECT_ID`, `NUXT_PUBLIC_SANITY_DATASET` | oui | oui |
| `BYPASS_TOKEN` | oui | facultatif |
| `NUXT_SANITY_WEBHOOK_SECRET` | oui | non |
| `NUXT_SANITY_VISUAL_EDITING_TOKEN`, `NUXT_PUBLIC_SANITY_VISUAL_EDITING_STUDIO_URL` | oui | non |
| `NUXT_PUBLIC_SITE_URL` | quand le domaine est connu | non |
| `NUXT_PUBLIC_ALLOW_INDEXING` | `true` à la bascule du domaine | non |
| `NUXT_PUBLIC_SHOP_ENABLED` | non, tant que la boutique est fermée | `true` |

## Référencement

Tant que `NUXT_PUBLIC_ALLOW_INDEXING` ne vaut pas `true`, toutes les pages sont en `noindex`. Une page légale dont le texte porte la mention `[FICTIF]` le reste et n'apparaît pas dans `/sitemap.xml`. Chaque jeu peut avoir sa propre image de partage dans le Studio.

## Parcours de fumée

```bash
pnpm --filter frontend exec playwright install chromium   # la première fois
pnpm testE2e                                               # construit le site et le sert en local
BASE_URL=https://<adresse> pnpm testE2e                    # vise un site déjà en ligne
```

## Contribuer

- `main` est la production, `staging` la branche de développement. Personne ne pousse directement sur l'une ou l'autre.
- Une branche par sujet (`feat/…`, `fix/…`, `chore/…`), une pull request vers `staging`, fusionnée en « rebase and merge ».
- La publication est une pull request `staging` vers `main`, fusionnée en « merge commit ».
- Commits au format Conventional Commits, description en français. Code, identifiants et URL en anglais.

## Sécurité

Le dépôt est public : aucun secret, aucune donnée personnelle, aucun visuel de tiers. Les secrets vivent dans les fichiers `.env` (ignorés) et chez l'hébergeur.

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

## Contribuer

- `main` est la production, `staging` la branche de développement. Personne ne pousse directement sur l'une ou l'autre.
- Une branche par sujet (`feat/…`, `fix/…`, `chore/…`), une pull request vers `staging`, fusionnée en « rebase and merge ».
- La publication est une pull request `staging` vers `main`, fusionnée en « merge commit ».
- Commits au format Conventional Commits, description en français. Code, identifiants et URL en anglais.

## Sécurité

Le dépôt est public : aucun secret, aucune donnée personnelle, aucun visuel de tiers. Les secrets vivent dans les fichiers `.env` (ignorés) et chez l'hébergeur.

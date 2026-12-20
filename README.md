# Unified Champions Club

Site de présentation du club esport de l'université Marie et Louis Pasteur.

C'est une **maquette mise en ligne** : le rendu final, avec des contenus écrits en dur. Il n'y a ni CMS, ni boutique, ni base de données. Si le projet est retenu, il sera reconstruit proprement.

## Lancer le site

Il faut Node 26 et pnpm.

```bash
cd frontend
pnpm install
pnpm dev
```

Le site est sur http://localhost:3000.

`pnpm build` génère les pages en HTML statique, `pnpm preview` sert le résultat.

## Où modifier quoi

| Pour changer | Fichier |
|---|---|
| Les jeux, les équipes, les joueurs, les matchs | `frontend/app/data/games.js` |
| Les actus | `frontend/app/data/news.js` |
| La boutique | `frontend/app/data/products.js` |
| Les liens (Discord, Twitch, réseaux) | `frontend/app/data/links.js` |
| Les textes d'une section | le composant de la section, dans `frontend/app/components/` |
| Le style | `frontend/app/assets/css/` |
| Les images | `frontend/public/img/` |

## Mettre en ligne

Sur Vercel, importer ce dépôt et choisir `frontend` comme **Root Directory**. Le reste est détecté automatiquement.

Les pages sont en `noindex` : le site n'apparaît pas dans les moteurs de recherche.

## Ce qui est provisoire

Les visuels de jeux (© Riot Games, Psyonix, Nintendo) sont des concepts à remplacer par des créations originales. Les photos sont des photos d'illustration. Les adversaires, les dates, les rosters, les produits et les prix sont des exemples.

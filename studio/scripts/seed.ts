/**
 * Remplit le dataset avec le contenu d'exemple. Relancer le script remplace les
 * mêmes documents (identifiants fixes), sans doublon.
 *
 *   pnpm --filter studio run seed -- --assets <dossier d'images>
 *
 * Sans dossier d'images, les documents sont créés sans visuels.
 */
import { createReadStream, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { getCliClient } from 'sanity/cli'

import { apiVersion } from '../env'
import * as content from './seed/content'

const client = getCliClient({ apiVersion })

const assetsFlag = process.argv.indexOf('--assets')
const assetsDirectory = assetsFlag > -1 ? resolve(process.argv[assetsFlag + 1] ?? '') : null

const uploads = new Map<string, Promise<string>>()

async function image(file: string, alt?: string) {
  if (!assetsDirectory) return undefined
  const path = join(assetsDirectory, `${file}.webp`)
  if (!existsSync(path)) throw new Error(`Image absente : ${path}`)

  let upload = uploads.get(file)
  if (!upload) {
    upload = client.assets
      .upload('image', createReadStream(path), { filename: `${file}.webp` })
      .then(asset => asset._id)
    uploads.set(file, upload)
  }
  return { _type: 'image', asset: { _type: 'reference', _ref: await upload }, ...(alt ? { alt } : {}) }
}

const reference = (id: string) => ({ _type: 'reference' as const, _ref: id })
const slug = (current: string) => ({ _type: 'slug' as const, current })
/** Rang au format du tri manuel (LexoRank). */
const rank = (index: number) => `0|${((index + 1) * 46656).toString(36).padStart(6, '0')}:`

async function gameDocuments(game: content.SeedGame, gameIndex: number) {
  const gameId = `game-${game.slug}`
  const layers = async (prefix: string, withMid: boolean) => ({
    bg: await image(`${prefix}-bg`),
    bgc: await image(`${prefix}-bgc`),
    mid: withMid ? await image(`${prefix}-mid`) : undefined,
    fg: await image(`${prefix}-fg`, game.alt),
    fgc: await image(`${prefix}-fgc`),
  })

  const documents: ({ _id: string, _type: string } & Record<string, unknown>)[] = [
    {
      _id: gameId,
      _type: 'game',
      orderRank: rank(gameIndex),
      name: game.name,
      slug: slug(game.slug),
      verticalWord: game.verticalWord,
      handTag: game.handTag,
      tone: game.tone,
      isConcept: true,
      wordSide: game.wordSide,
      wordScale: game.wordScale,
      tagPosition: game.tagPosition,
      keyArtFocus: { x: 50, y: game.focusY },
      layers: {
        desktop: await layers(`l-${game.key}`, true),
        mobile: await layers(`l-${game.key}-m`, false),
      },
      keyVisual: { desktop: await image(`g-${game.key}`), alt: game.alt },
    },
  ]

  for (const [squadIndex, squad] of game.squads.entries()) {
    const squadId = `squad-${squad.slug}`
    documents.push({
      _id: squadId,
      _type: 'squad',
      orderRank: rank(gameIndex * 10 + squadIndex),
      game: reference(gameId),
      prefix: 'UC',
      name: squad.name,
      slug: slug(squad.slug),
      level: squad.level,
    })
    documents.push({
      _id: `match-${squad.slug}`,
      _type: 'match',
      startsAt: new Date(squad.startsAt).toISOString(),
      squad: reference(squadId),
      opponent: '[Adversaire]',
    })
    for (const [playerIndex, role] of game.roles.entries()) {
      const portrait = `p${((gameIndex * 2 + squadIndex + playerIndex) % 6) + 1}`
      documents.push({
        _id: `player-${squad.slug}-${playerIndex + 1}`,
        _type: 'player',
        orderRank: rank((gameIndex * 10 + squadIndex) * 10 + playerIndex),
        // Portraits de banques d'images libres : aucun joueur réel.
        imageConsent: true,
        nickname: '[Pseudo]',
        role,
        portrait: await image(portrait, 'Photo d’illustration d’une personne qui joue'),
        squad: reference(squadId),
      })
    }
  }
  return documents
}

function legalBody(about: string) {
  const block = (key: string, text: string) => ({
    _key: key,
    _type: 'block',
    style: 'normal',
    markDefs: [],
    children: [{ _key: `${key}-text`, _type: 'span', marks: [], text }],
  })
  return [
    block('notice', '[FICTIF] Ce texte est provisoire et n’a aucune valeur juridique.'),
    block('about', `Cette page présentera : ${about}.`),
  ]
}

async function seed() {
  const documents: ({ _id: string, _type: string } & Record<string, unknown>)[] = [
    { _id: 'siteSettings', _type: 'siteSettings', ...content.siteSettings },
    {
      _id: 'homepage',
      _type: 'homepage',
      ...content.homepage,
      hero: {
        ...content.homepage.hero,
        image: await image('hero', 'Des joueurs fêtent un point autour d’un PC (photo d’illustration)'),
        imageMobile: await image('hero-m', 'Des joueurs fêtent un point autour d’un PC (photo d’illustration)'),
      },
      gameDay: { ...content.homepage.gameDay, image: await image('gday', 'Des joueurs fêtent un point (photo d’illustration)') },
      club: { ...content.homepage.club, image: await image('team', 'Une équipe célèbre autour d’un écran (photo d’illustration)') },
    },
  ]

  for (const [index, game] of content.games.entries()) {
    documents.push(...await gameDocuments(game, index))
  }

  for (const item of content.news) {
    const { id, ...fields } = item
    documents.push({ _id: `news-${id}`, _type: 'news', ...fields, ctaUrl: content.discordUrl })
  }

  for (const [index, product] of content.products.entries()) {
    const key = product.key ?? product.slug
    documents.push({
      _id: `product-${product.slug}`,
      _type: 'product',
      orderRank: rank(index),
      name: product.name,
      slug: slug(product.slug),
      subtitle: product.subtitle,
      sizes: product.sizes,
      status: 'soon',
      modelPhoto: await image(`ph-${key}`, `Photo de studio : ${product.name}`),
      detailPhoto: await image(`ph-${key}-d`),
    })
  }

  for (const page of content.legalPages) {
    documents.push({
      _id: `legalPage-${page.slug}`,
      _type: 'legalPage',
      title: page.title,
      slug: slug(page.slug),
      updatedAt: new Date().toISOString().slice(0, 10),
      body: legalBody(page.about),
    })
  }

  const transaction = client.transaction()
  for (const document of documents) transaction.createOrReplace(document)
  await transaction.commit()

  process.stdout.write(`${documents.length} documents écrits, ${uploads.size} images envoyées.\n`)
}

await seed()

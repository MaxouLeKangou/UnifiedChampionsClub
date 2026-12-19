import { encodeSignatureHeader, isValidSignature } from '@sanity/webhook'
import { describe, expect, it } from 'vitest'

import { pathsToRevalidate, withPayloads } from '../../server/utils/revalidate'

const slugs = { games: ['valorant', 'mario-kart'], products: ['hoodie'] }
const teams = ['/teams/valorant', '/teams/mario-kart']

describe('pathsToRevalidate', () => {
  it('rafraîchit la landing et les pages de jeu après un changement d’équipe', () => {
    for (const type of ['game', 'squad', 'player', 'match']) {
      expect(pathsToRevalidate(type, slugs)).toEqual(['/', ...teams])
    }
  })

  it('garde la page d’un jeu supprimé dans la liste', () => {
    expect(pathsToRevalidate('game', slugs, 'fortnite')).toContain('/teams/fortnite')
  })

  it('ignore une adresse qui n’est pas un slug', () => {
    expect(pathsToRevalidate('game', slugs, '../api')).toEqual(['/', ...teams])
  })

  it('limite une actu à la landing', () => {
    expect(pathsToRevalidate('news', slugs)).toEqual(['/'])
  })

  it('rafraîchit la boutique après un changement de produit', () => {
    expect(pathsToRevalidate('product', slugs)).toEqual(['/', '/shop', '/shop/hoodie'])
  })

  it('rafraîchit toutes les pages après un changement de réglages', () => {
    expect(pathsToRevalidate('siteSettings', slugs)).toEqual(['/', ...teams, '/shop', '/shop/hoodie', '/legal', '/privacy', '/terms'])
  })

  it('ne fait rien pour un autre type', () => {
    expect(pathsToRevalidate('sanity.imageAsset', slugs)).toEqual([])
  })
})

describe('withPayloads', () => {
  it('ajoute les données de navigation de chaque page', () => {
    expect(withPayloads(['/', '/shop'])).toEqual(['/', '/_payload.json', '/shop', '/shop/_payload.json'])
  })
})

describe('signature du webhook', () => {
  const body = JSON.stringify({ _type: 'news' })
  const secret = 'un-secret-de-test'

  it('accepte une requête signée avec le bon secret', async () => {
    const signature = await encodeSignatureHeader(body, Date.now(), secret)
    expect(await isValidSignature(body, signature, secret)).toBe(true)
  })

  it('refuse un corps modifié ou un autre secret', async () => {
    const signature = await encodeSignatureHeader(body, Date.now(), secret)
    expect(await isValidSignature('{"_type":"game"}', signature, secret)).toBe(false)
    expect(await isValidSignature(body, signature, 'autre-secret')).toBe(false)
  })
})

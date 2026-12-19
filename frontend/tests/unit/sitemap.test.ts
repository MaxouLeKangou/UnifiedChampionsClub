import { describe, expect, it } from 'vitest'

import { sitemapPaths, sitemapXml } from '../../server/utils/sitemap'

const content = {
  games: ['valorant'],
  products: ['cap'],
  legal: [{ slug: 'legal', fictive: false }, { slug: 'terms', fictive: true }],
}

describe('plan du site', () => {
  it('écarte la boutique fermée et les textes provisoires', () => {
    expect(sitemapPaths(content, false)).toEqual(['/', '/teams/valorant', '/legal'])
  })

  it('ajoute la boutique quand elle est ouverte', () => {
    expect(sitemapPaths(content, true)).toContain('/shop/cap')
  })

  it('écrit des adresses complètes', () => {
    expect(sitemapXml('https://club.example', ['/teams/valorant'])).toContain('<loc>https://club.example/teams/valorant</loc>')
  })
})

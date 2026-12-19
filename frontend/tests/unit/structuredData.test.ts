import { describe, expect, it } from 'vitest'

import { organizationData, toJsonLd } from '../../app/utils/structuredData'

describe('données structurées', () => {
  const data = organizationData({ name: 'Club', url: 'https://club.example/', logo: 'https://club.example/l.svg', links: ['https://x.example', '', null] })

  it('ne garde que les liens renseignés', () => {
    expect(data.sameAs).toEqual(['https://x.example'])
  })

  it('ne laisse pas un texte refermer la balise', () => {
    expect(toJsonLd({ name: '</script>' })).not.toContain('</script>')
  })
})

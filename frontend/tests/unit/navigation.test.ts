import { describe, expect, it } from 'vitest'

import { siteLinks } from '../../app/utils/navigation'

describe('siteLinks', () => {
  it('cache la boutique tant qu’elle est fermée', () => {
    expect(siteLinks(false).map(link => link.hash)).not.toContain('#shop')
  })

  it('place la boutique après les équipes quand elle est ouverte', () => {
    expect(siteLinks(true).map(link => link.hash).slice(1, 3)).toEqual(['#teams', '#shop'])
  })
})

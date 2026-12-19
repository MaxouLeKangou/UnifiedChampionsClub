import { describe, expect, it } from 'vitest'

import { isPreviewRequest, localPath } from '../../shared/utils/preview'

describe('isPreviewRequest', () => {
  it('exige le jeton de contournement exact', () => {
    expect(isPreviewRequest('secret', 'secret')).toBe(true)
    expect(isPreviewRequest('autre', 'secret')).toBe(false)
    expect(isPreviewRequest(undefined, 'secret')).toBe(false)
  })

  it('refuse tout sans jeton configuré', () => {
    expect(isPreviewRequest('', '')).toBe(false)
  })
})

describe('localPath', () => {
  it('garde une page du site', () => {
    expect(localPath('/teams/valorant?x=1')).toBe('/teams/valorant?x=1')
  })

  it('renvoie à l’accueil toute autre destination', () => {
    for (const path of ['https://example.com', '//example.com', '/\\example.com', 'teams', undefined]) {
      expect(localPath(path)).toBe('/')
    }
  })
})

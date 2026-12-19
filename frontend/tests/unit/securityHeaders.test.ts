import { describe, expect, it } from 'vitest'

import { securityHeaders } from '../../config/securityHeaders'

const policy = (studioUrl?: string) => securityHeaders(studioUrl)['Content-Security-Policy']

describe('en-têtes de sécurité', () => {
  it('n’autorise aucun cadre extérieur sans aperçu', () => {
    expect(policy()).toMatch(/frame-ancestors 'self'$/)
  })

  it('autorise le seul Studio pour l’aperçu', () => {
    expect(policy('https://club.sanity.studio/x')).toContain('frame-ancestors \'self\' https://club.sanity.studio')
  })
})

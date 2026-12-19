import { describe, expect, it } from 'vitest'

import { formatPrice, formatSizes } from '../../app/utils/format'

// Espace insécable fine entre les milliers, insécable avant le symbole.
const plain = (text: string) => text.replace(/\s/g, ' ')

describe('formatPrice', () => {
  it('écrit les euros ronds sans centimes', () => {
    expect(plain(formatPrice(25))).toBe('25 €')
  })

  it('garde les deux décimales d’un prix à centimes', () => {
    expect(plain(formatPrice(25.5))).toBe('25,50 €')
  })

  it('affiche « XX € » tant que le prix manque', () => {
    expect(formatPrice(null)).toBe('XX €')
    expect(formatPrice(undefined)).toBe('XX €')
  })
})

describe('formatSizes', () => {
  it('résume une série de tailles à ses bornes', () => {
    expect(formatSizes(['S', 'M', 'L', 'XL', 'XXL'])).toBe('S à XXL')
  })

  it('écrit une ou deux tailles en entier', () => {
    expect(formatSizes(['taille unique'])).toBe('taille unique')
    expect(formatSizes(['M', 'L'])).toBe('M, L')
    expect(formatSizes([])).toBe('')
  })
})

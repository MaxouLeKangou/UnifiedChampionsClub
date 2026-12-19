import { describe, expect, it } from 'vitest'

import { formatFullDate } from '../../app/utils/dates'
import { isFictive } from '../../shared/utils/legal'

describe('pages légales', () => {
  it('reconnaît la mention « [FICTIF] » dans le titre ou le texte', () => {
    expect(isFictive({ title: 'Mentions légales', body: [{ children: [{ text: '[FICTIF] provisoire' }] }] })).toBe(true)
    expect(isFictive({ title: 'Mentions légales', body: [] })).toBe(false)
  })

  it('date la mise à jour avec son année', () => {
    expect(formatFullDate('2026-12-19')).toBe('19 décembre 2026')
    expect(formatFullDate('2027-01-01')).toBe('1er janvier 2027')
  })
})

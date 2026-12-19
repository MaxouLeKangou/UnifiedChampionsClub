import { describe, expect, it } from 'vitest'

import { formatLongDate, formatMatchDate, matchDateParts, newsDateParts } from '../../app/utils/dates'

describe('dates des rencontres', () => {
  it('affiche l’heure de Paris, quel que soit le fuseau du serveur', () => {
    expect(formatMatchDate('2027-01-16T19:30:00Z')).toBe('Sam. 16 janv. · 20h30')
  })

  it('suit l’heure d’été', () => {
    expect(matchDateParts('2027-05-12T07:00:00Z')).toEqual({ day: 'Mer. 12', time: 'mai · 9h00' })
  })
})

describe('dates des actus', () => {
  it('sépare le jour et le mois', () => {
    expect(newsDateParts('2027-02-06')).toEqual({ day: '06', month: 'févr.' })
  })

  it('écrit « 1er » pour le premier du mois', () => {
    expect(formatLongDate('2027-02-01')).toBe('1er février')
    expect(formatLongDate('2027-01-10')).toBe('10 janvier')
  })
})

import { describe, expect, it } from 'vitest'

import { nextMatchOfGame, nextMatchPerGame } from '../../app/utils/matches'
import { selectNews } from '../../app/utils/news'

const entry = (id: string, day: number, extra: { featured?: boolean, status?: string } = {}) => ({
  id,
  status: extra.status ?? 'open',
  featured: extra.featured ?? false,
  publishedAt: `2026-12-${String(day).padStart(2, '0')}T09:00:00+01:00`,
})

describe('selectNews', () => {
  it('met à la une l’actu marquée, même si une autre est plus récente', () => {
    const { lead, others } = selectNews([entry('récente', 20), entry('une', 1, { featured: true })])
    expect(lead?.id).toBe('une')
    expect(others.map(item => item.id)).toEqual(['récente'])
  })

  it('limite la liste à trois actus, de la plus récente à la plus ancienne', () => {
    const { lead, others } = selectNews([1, 2, 3, 4, 5].map(day => entry(`j${day}`, day)))
    expect(lead?.id).toBe('j5')
    expect(others.map(item => item.id)).toEqual(['j4', 'j3', 'j2'])
  })

  it('écarte les actus terminées', () => {
    const { lead, others } = selectNews([entry('finie', 9, { status: 'finished', featured: true })])
    expect(lead).toBeUndefined()
    expect(others).toEqual([])
  })
})

describe('prochaines rencontres', () => {
  const matches = [
    { startsAt: '2027-01-24T14:00:00+01:00', gameId: 'rl' },
    { startsAt: '2027-01-16T20:30:00+01:00', gameId: 'val' },
    { startsAt: '2027-01-17T15:00:00+01:00', gameId: 'val' },
  ]

  it('garde une rencontre par jeu, dans l’ordre du calendrier', () => {
    expect(nextMatchPerGame(matches).map(match => match.gameId)).toEqual(['val', 'rl'])
    expect(nextMatchOfGame(matches, 'val')?.startsAt).toBe('2027-01-16T20:30:00+01:00')
  })

  it('ne trouve rien pour un jeu sans rencontre', () => {
    expect(nextMatchOfGame(matches, 'mk')).toBeUndefined()
  })
})

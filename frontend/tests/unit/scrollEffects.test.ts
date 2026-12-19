import { describe, expect, it } from 'vitest'

import { bandShift, depth, joinGrowth } from '../../app/utils/scrollEffects'

describe('effets au défilement', () => {
  it('limite le décalage du bandeau', () => {
    expect(bandShift(100)).toBe(-35)
    expect(bandShift(5000)).toBe(-420)
  })

  it('fait grandir le titre à mesure qu’il monte', () => {
    expect(joinGrowth(900, 900)).toBe(0)
    expect(joinGrowth(0, 900)).toBe(1)
  })

  it('situe un bloc autour du milieu de l’écran', () => {
    expect(depth(350, 200, 900)).toBe(0)
    expect(depth(2000, 200, 900)).toBe(-1)
    expect(depth(-800, 200, 900)).toBe(1)
  })
})

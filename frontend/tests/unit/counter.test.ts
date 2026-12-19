import { describe, expect, it } from 'vitest'

import { countUp } from '../../app/utils/counter'

describe('countUp', () => {
  it('compte avec le signe et les décimales du texte', () => {
    expect(countUp('+0,25', 0)).toBe('+0,00')
    expect(countUp('+0,25', 1)).toBe('+0,25')
    expect(countUp('4', 0.5)).toBe('4')
  })

  it('part de près de la fin pour une année', () => {
    expect(countUp('2021', 0)).toBe('1981')
  })

  it('laisse tel quel un texte qui n’est pas un nombre seul', () => {
    expect(countUp('BUT MMI', 0.5)).toBe('BUT MMI')
    expect(countUp('4 jeux', 0.5)).toBe('4 jeux')
  })
})

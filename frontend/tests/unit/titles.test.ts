import { describe, expect, it } from 'vitest'

import { fittedSize, splitTitle, titleSize } from '../../app/utils/titles'

describe('splitTitle', () => {
  it('garde un mot seul sur sa ligne', () => {
    expect(splitTitle('Valorant')).toEqual(['Valorant'])
  })

  it('met deux mots sur deux lignes', () => {
    expect(splitTitle('Rocket League')).toEqual(['Rocket', 'League'])
  })

  it('équilibre deux lignes à partir de trois mots', () => {
    expect(splitTitle('League of Legends')).toEqual(['League of', 'Legends'])
    expect(splitTitle('Call of Duty')).toEqual(['Call of', 'Duty'])
  })
})

describe('titleSize', () => {
  it('garde le corps maximal pour un titre court', () => {
    expect(titleSize(['Mario', 'Kart'], 31)).toBe(31)
  })

  it('réduit un titre long pour qu’il tienne dans la boîte', () => {
    const size = titleSize(['Counter-Strike'], 31)
    expect(size).toBeLessThan(31)
    expect(size * 14 * 0.48).toBeLessThanOrEqual(90)
  })

  it('rend le maximum sans texte', () => {
    expect(titleSize([], 31)).toBe(31)
  })
})

describe('titres en aperçu', () => {
  // Suite de caractères invisibles, comme celles que l’aperçu ajoute aux textes.
  const hidden = '\u200B\u200C\u200D\uFEFF'.repeat(40)

  it('ne les compte pas dans la taille', () => {
    expect(titleSize([`Valorant${hidden}`], 31)).toBe(titleSize(['Valorant'], 31))
  })

  it('ne les compte pas pour équilibrer les lignes', () => {
    expect(splitTitle(`League of Legends${hidden}`).map(line => line.replace(hidden, ''))).toEqual(['League of', 'Legends'])
  })
})

describe('fittedSize', () => {
  it('ne touche pas un titre qui tient', () => {
    expect(fittedSize(40, 300, 280)).toBe(40)
  })

  it('réduit en proportion un titre qui déborde', () => {
    expect(fittedSize(100, 300, 400)).toBeCloseTo(73.5)
  })
})

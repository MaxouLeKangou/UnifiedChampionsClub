/** Valeurs qui suivent le défilement, lues par motion.css. */

const clamp = (value: number, minimum: number, maximum: number) => Math.min(maximum, Math.max(minimum, value))

/** Décalage horizontal du bandeau, en pixels : limité pour ne jamais le vider. */
export function bandShift(scrollY: number) {
  return -Math.min(scrollY * 0.35, 420)
}

/** Croissance du titre « Rejoins le club », de 0 à 1, à mesure qu'il monte à l'écran. */
export function joinGrowth(top: number, viewportHeight: number) {
  return clamp((viewportHeight - top) / (viewportHeight * 0.85), 0, 1)
}

/** Position d'un bloc par rapport au milieu de l'écran : -1 en dessous, 1 au-dessus. */
export function depth(top: number, height: number, viewportHeight: number) {
  return clamp((viewportHeight / 2 - (top + height / 2)) / ((viewportHeight + height) / 2), -1, 1)
}

export function applyScrollEffects() {
  const viewportHeight = window.innerHeight
  const room = document.documentElement.scrollHeight - viewportHeight

  const progress = document.querySelector<HTMLElement>('.progress')
  progress?.style.setProperty('scale', `${room > 0 ? clamp(window.scrollY / room, 0, 1) : 0} 1`)

  document.querySelector<HTMLElement>('.band')?.style.setProperty('--x', `${bandShift(window.scrollY).toFixed(1)}px`)

  const join = document.querySelector<HTMLElement>('#join')
  join?.style.setProperty('--g', joinGrowth(join.getBoundingClientRect().top, viewportHeight).toFixed(4))

  for (const block of document.querySelectorAll<HTMLElement>('.squad')) {
    const { top, height } = block.getBoundingClientRect()
    block.style.setProperty('--k', depth(top, height, viewportHeight).toFixed(4))
  }
}

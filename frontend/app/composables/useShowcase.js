// Le JavaScript de la maquette, installé à l'arrivée sur une page et retiré quand on la quitte.
export function useShowcase({ isTeam = false } = {}) {
  const firstLoad = useNuxtApp().isHydrating
  // Au premier chargement, Nuxt retire l'ancre de l'adresse le temps de l'hydratation : on la lit après.
  const ready = firstLoad ? new Promise((resolve) => onNuxtReady(resolve)) : null
  let listeners
  let motion
  let intro

  onMounted(async () => {
    listeners = new AbortController()
    const { signal } = listeners
    const { body } = document

    // L'entrée « Prêts ? Game ! » ne joue qu'à la première arrivée sur l'accueil.
    if (isTeam) body.classList.add('seen')
    else if (!body.classList.contains('seen')) intro = setTimeout(() => body.classList.add('seen'), 3800)

    const controls = setupControls({ isTeam, signal, getLoco: () => motion?.loco })
    fitTitles()
    document.fonts.load('italic 900 60px Arc').then(fitTitles)
    addEventListener('load', fitTitles, { signal })
    addEventListener('resize', fitTitles, { signal })

    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const { default: LocomotiveScroll } = await import('locomotive-scroll')
      if (signal.aborted) return
      motion = startScrollMotion(LocomotiveScroll)
    }

    // Arrivée avec une ancre : lien partagé, ou lien venu d'une autre page.
    await ready
    await document.fonts.ready
    if (signal.aborted) return
    if (location.hash.length > 1 && location.hash !== '#top') {
      body.classList.add('seen')
      controls.scrollToHash(location.hash, true)
    } else if (isTeam && !firstLoad) {
      document.querySelector('.team h1')?.focus({ preventScroll: true })
    }
  })

  onBeforeUnmount(() => {
    clearTimeout(intro)
    listeners?.abort()
    motion?.destroy()
    document.body.classList.remove('menu-open')
  })
}

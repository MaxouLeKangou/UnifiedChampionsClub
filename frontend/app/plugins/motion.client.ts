import type LocomotiveScroll from 'locomotive-scroll'

/** Ce qui suspend le défilement : l'intro ou le menu mobile. */
export type ScrollHold = 'intro' | 'menu'

/** Durée d'un défilement vers une ancre, en secondes. */
const anchorDuration = 1.3

/**
 * Défilement fluide et apparitions (Locomotive Scroll). Une seule instance,
 * recréée à chaque page. Ni en mouvement réduit, ni dans l'aperçu du Studio :
 * les contenus sont alors simplement visibles.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const root = document.documentElement
  const preview = usePreview()
  const holds = new Set<ScrollHold>()
  let Scroller: typeof LocomotiveScroll | undefined
  let scroller: LocomotiveScroll | undefined
  let queued = false

  function queueEffects() {
    if (queued) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      applyScrollEffects()
    })
  }

  function create() {
    if (!Scroller) return
    scroller?.destroy()
    const created = new Scroller({ lenisOptions: { lerp: 0.09, wheelMultiplier: 0.9 }, scrollCallback: queueEffects })
    scroller = created
    // Il ne démarre qu'à l'image suivante : le suspendre avant n'a aucun effet.
    requestAnimationFrame(() => {
      if (holds.size > 0) created.stop()
      queueEffects()
    })
  }

  function scrollTo(target: string | number | HTMLElement, { immediate = false } = {}) {
    // Menu ouvert : la page saute derrière le volet, sans jamais défiler.
    const jump = immediate || holds.has('menu')
    if (scroller) {
      scroller.scrollTo(target, { immediate: jump, duration: anchorDuration, force: true })
      return
    }

    const behavior = jump ? 'instant' : 'auto'
    if (typeof target === 'number') window.scrollTo({ top: target, behavior })
    else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView({ behavior })
  }

  function hold(reason: ScrollHold) {
    holds.add(reason)
    scroller?.stop()
  }

  function release(reason: ScrollHold) {
    holds.delete(reason)
    if (holds.size === 0) scroller?.start()
  }

  nuxtApp.hook('app:suspense:resolve', async () => {
    if (Scroller || preview.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    Scroller = (await import('locomotive-scroll')).default
    root.classList.add('fx')
    create()
    window.addEventListener('resize', queueEffects)
  })

  // Les éléments de la nouvelle page ne sont connus qu'une fois celle-ci rendue.
  nuxtApp.hook('page:finish', () => {
    if (scroller) requestAnimationFrame(create)
  })

  // Dès qu'on change de page, l'entrée est passée. Le chemin est comparé, car
  // Nuxt rejoue la route de départ juste après l'hydratation.
  useRouter().beforeEach((to, from) => {
    if (from.matched.length > 0 && to.path !== from.path) root.classList.add('seen')
  })

  // Recliquer l'ancre courante ne change pas d'adresse : on défile quand même.
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#"]')
    if (!link?.hash || link.closest('.sheet')) return
    if (link.pathname === location.pathname && link.hash === location.hash) scrollTo(link.hash)
  })

  return { provide: { motion: { scrollTo, hold, release } } }
})

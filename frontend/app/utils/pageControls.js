// Menu mobile, liens d'ancre et effets qui suivent le pointeur (repris de main.base.js, dans la maquette).
export function setupControls({ isTeam, signal, getLoco }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches

  const scrollToHash = (hash, immediate) => {
    const target = hash === '#top' ? null : document.getElementById(hash.slice(1))
    const loco = getLoco()
    if (loco) {
      loco.resize()
      // Une position calculée : celle que Lenis déduit de l'élément est fausse si un défilement natif est en cours.
      const position = target ? target.getBoundingClientRect().top + scrollY : 0
      loco.scrollTo(position, { immediate, duration: 1.3, force: true })
    } else if (target) target.scrollIntoView({ behavior: 'instant' })
    else scrollTo({ top: 0, behavior: 'instant' })
  }

  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open)
    document.querySelectorAll('.nav .menu').forEach((button) => button.setAttribute('aria-expanded', open))
    const loco = getLoco()
    if (loco && document.body.classList.contains('seen')) open ? loco.stop() : loco.start()
  }

  document.addEventListener('click', (event) => {
    if (event.target.closest('.nav .menu')) return setMenu(true)
    if (event.target.closest('.sheet .menu')) return setMenu(false)

    const link = event.target.closest('a[href^="#"]')
    if (!link) return
    event.preventDefault()
    const hash = link.getAttribute('href')
    const go = (immediate) => {
      history.replaceState(history.state, '', hash)
      if (hash !== '#top') document.body.classList.add('seen')
      scrollToHash(hash, immediate)
    }
    if (!link.closest('.sheet')) return go(isTeam)

    // Dans le menu : le lien s'allume, la page saute derrière le volet encore fermé, puis il se lève.
    if (link.classList.contains('tap')) return
    link.classList.add('tap')
    setTimeout(() => {
      go(true)
      setMenu(false)
      setTimeout(() => link.classList.remove('tap'), 700)
    }, still ? 0 : 320)
  }, { signal })

  addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false) }, { signal })

  if (matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
    const clamp = (value) => Math.max(-1, Math.min(1, value)).toFixed(3)
    // Le pointeur au-dessus de `area`, mesuré par rapport à `box`, pilote --mx et --my sur `target`.
    const follow = (area, box, target) => {
      const set = (x, y) => {
        target.style.setProperty('--mx', x)
        target.style.setProperty('--my', y)
      }
      area.addEventListener('pointermove', (event) => {
        const rect = box.getBoundingClientRect()
        set(clamp(((event.clientX - rect.left) / rect.width) * 2 - 1), clamp(((event.clientY - rect.top) / rect.height) * 2 - 1))
      }, { signal })
      area.addEventListener('pointerleave', () => set(0, 0), { signal })
    }
    document.querySelectorAll('.poster').forEach((poster) => follow(poster, poster.querySelector('.art'), poster))
    document.querySelectorAll('.t-hero').forEach((hero) => follow(hero, hero, hero.querySelector('.keyart')))
  }

  return { scrollToHash }
}

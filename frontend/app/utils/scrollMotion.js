// Apparitions, parallaxe, compteurs, barre de lecture et défilement fluide (repris de fx.js, dans la maquette).

// Ce qui entre à l'écran : [sélecteur, mouvement, délai entre voisins, attente], en secondes.
const entrances = [
  ['.news .head h2', 'mask'], ['.news .head>p', 'wipe', 0.25], ['.news__lead', 'card'], ['.news__list li', 'right', 0.1],
  ['#teams .head h2', 'mask'], ['#teams .head>p', 'wipe', 0.25],
  ['.poster', 'card', 0.12],
  ['.squad .tag', 'wipe'], ['.squad>img', 'rise', 0, 0.05], ['.squad h2 span', 'mask', 0.14],
  ['.schedule>p', 'wipe'], ['.schedule li', 'right', 0.09], ['.schedule>a', 'up'],
  ['#club h2', 'mask'], ['#club .words>p', 'up', 0.12], ['#club dl>div', 'up', 0.12], ['#club figure', 'photo'], ['#club figcaption', 'wipe', 0, 0.55],
  ['#join h2 span', 'mask', 0.16], ['#join .r1', 'pop', 0, 0.45], ['#join>p', 'up', 0, 0.2], ['#join>div>a', 'up', 0.1, 0.3],
  ['footer .mega', 'mask'], ['footer .cols>div', 'up', 0.1],
  ['.players h2', 'mask'], ['.shop>li', 'up', 0.12], ['#shop .head h2', 'mask'], ['.open-shop', 'up'], ['.players li', 'card', 0.1], ['.others a', 'right', 0.08],
]

// Parallaxe de Locomotive : négatif = en retard sur la page, positif = en avance. La 2e vitesse vaut pour un élément sur deux.
const speeds = [
  ['.hero .wall', -0.3], ['.hero .shot img', -0.12], ['.hero h1', 0.09], ['.hero .next', 0.09], ['.hero>.tag.h1', 0.14],
  ['.posters>.poster', 0.035, -0.02],
  ['.squad>img', 0.05], ['#club figure img', 0.06], ['#club figcaption', 0.14],
]

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

// Fait défiler le nombre d'une statistique, du départ jusqu'à sa valeur écrite.
function countUp(element) {
  const node = [...element.childNodes].find((child) => child.nodeType === 3 && /\d/.test(child.nodeValue))
  if (!node) return
  const text = node.nodeValue.trim()
  const end = parseFloat(text.replace('+', '').replace(',', '.'))
  const decimals = (text.split(',')[1] || '').length
  const sign = text.startsWith('+') ? '+' : ''
  const from = end > 1000 ? end - 40 : 0
  const start = performance.now()
  const tick = (time) => {
    const progress = Math.min((time - start) / 1400, 1)
    const value = from + (end - from) * (1 - Math.pow(1 - progress, 3))
    node.nodeValue = progress < 1 ? sign + value.toFixed(decimals).replace('.', ',') : text
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

export function startScrollMotion(LocomotiveScroll) {
  const root = document.documentElement
  const all = (selector) => [...document.querySelectorAll(selector)]
  const listeners = new AbortController()
  const { signal } = listeners

  entrances.forEach(([selector, move, step = 0, wait = 0]) => {
    const siblings = new Map()
    all(selector).forEach((element) => {
      const rank = siblings.get(element.parentNode) || 0
      siblings.set(element.parentNode, rank + 1)
      element.dataset.fx = move
      element.style.setProperty('--d', `${wait + rank * step}s`)
      element.setAttribute('data-scroll', '')
      element.setAttribute('data-scroll-class', 'in')
      if (element.querySelector('dt')) element.setAttribute('data-scroll-call', 'uc-stat')
    })
  })
  addEventListener('uc-stat', (event) => {
    const block = event.detail?.target
    if (!block || block.dataset.counted) return
    block.dataset.counted = '1'
    const number = block.querySelector('dt')
    if (number) countUp(number)
  }, { signal })

  speeds.forEach(([selector, speed, alternate]) => {
    all(selector).forEach((element, i) => {
      element.setAttribute('data-scroll', '')
      element.setAttribute('data-scroll-speed', alternate && i % 2 ? alternate : speed)
    })
  })
  root.classList.add('fx')

  // Ce qui suit le défilement : --k (de -1 sous le milieu de l'écran à 1), --p, --x et --g.
  const depth = all('.poster .art, .squad')
  const hero = document.querySelector('.hero')
  const join = document.getElementById('join')
  const band = document.querySelector('.band')
  const bar = document.body.appendChild(Object.assign(document.createElement('i'), { className: 'progress' }))
  let queued = false
  const frame = () => {
    queued = false
    const height = innerHeight
    const max = root.scrollHeight - height
    bar.style.scale = `${max > 0 ? clamp(scrollY / max, 0, 1) : 0} 1`
    if (hero) {
      hero.style.setProperty('--p', clamp(scrollY / hero.offsetHeight, 0, 1).toFixed(4))
      band?.style.setProperty('--x', `${(-Math.min(scrollY * 0.35, 420)).toFixed(1)}px`)
      if (join) join.style.setProperty('--g', clamp((height - join.getBoundingClientRect().top) / (height * 0.85), 0, 1).toFixed(4))
    }
    depth.forEach((element) => {
      const rect = element.getBoundingClientRect()
      if (!rect.height || rect.bottom < -100 || rect.top > height + 100) return
      element.style.setProperty('--k', clamp((height / 2 - (rect.top + rect.height / 2)) / ((height + rect.height) / 2), -1, 1).toFixed(4))
    })
  }
  const ask = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(frame)
  }
  addEventListener('scroll', ask, { passive: true, signal })
  addEventListener('resize', ask, { signal })
  addEventListener('click', () => setTimeout(ask, 30), { signal })
  frame()

  // Défilement fluide (Lenis, dans Locomotive), retenu tant que l'entrée n'est pas jouée.
  const loco = new LocomotiveScroll({ lenisOptions: { lerp: 0.09, wheelMultiplier: 0.9 }, scrollCallback: ask })
  let observer
  if (!document.body.classList.contains('seen')) {
    loco.stop()
    observer = new MutationObserver(() => {
      if (!document.body.classList.contains('seen')) return
      observer.disconnect()
      if (!document.body.classList.contains('menu-open')) loco.start()
    })
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
  }

  return {
    loco,
    destroy() {
      listeners.abort()
      observer?.disconnect()
      loco.destroy()
      bar.remove()
      root.classList.remove('fx')
    },
  }
}

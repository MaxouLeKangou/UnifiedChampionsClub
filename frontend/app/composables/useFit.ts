import type { Ref } from 'vue'

/**
 * Réduit un titre tant que sa plus longue ligne dépasse la boîte : aucun mot
 * coupé, quelle que soit la largeur de l'écran. Les lignes sont les éléments
 * enfants du titre.
 */
export function useFit(target: Readonly<Ref<HTMLElement | null>>) {
  let observer: ResizeObserver | undefined
  let lastWidth = 0

  function fit() {
    const title = target.value
    if (!title) return
    title.style.fontSize = ''

    const room = title.clientWidth
    if (!room) return

    const widest = Math.max(0, ...Array.from(title.children, line => (line as HTMLElement).offsetWidth))
    if (widest <= room) return

    title.style.fontSize = `${fittedSize(parseFloat(getComputedStyle(title).fontSize), room, widest)}px`
  }

  onMounted(async () => {
    await document.fonts.ready
    if (!target.value) return

    // Seule la largeur compte : réduire le corps change la hauteur, pas la boîte.
    observer = new ResizeObserver(([entry]) => {
      if (!entry || entry.contentRect.width === lastWidth) return
      lastWidth = entry.contentRect.width
      fit()
    })
    observer.observe(target.value)
  })

  onBeforeUnmount(() => observer?.disconnect())
}

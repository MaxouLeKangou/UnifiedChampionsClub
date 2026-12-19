import type { Ref } from 'vue'

interface Targets {
  /** Élément qui reçoit les mouvements du pointeur. */
  listen: HTMLElement
  /** Élément par rapport auquel la position est mesurée. */
  measure: HTMLElement
  /** Élément qui reçoit « --mx » et « --my », de -1 à 1. */
  apply: HTMLElement
}

const clamp = (value: number) => Math.max(-1, Math.min(1, value)).toFixed(3)

/**
 * Les calques d'un visuel glissent avec le pointeur. Seulement avec une souris,
 * sans demande de mouvement réduit, et hors aperçu.
 */
export function usePointerShift(element: Readonly<Ref<HTMLElement | null>>, resolve: (element: HTMLElement) => Targets | undefined) {
  const preview = usePreview()
  let cleanUp: (() => void) | undefined

  onMounted(() => {
    const allowed = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const targets = element.value && resolve(element.value)
    if (!targets || !allowed.matches || preview.value) return

    const { listen, measure, apply } = targets
    const set = (x: string, y: string) => {
      apply.style.setProperty('--mx', x)
      apply.style.setProperty('--my', y)
    }
    const move = (event: PointerEvent) => {
      const box = measure.getBoundingClientRect()
      set(clamp((event.clientX - box.left) / box.width * 2 - 1), clamp((event.clientY - box.top) / box.height * 2 - 1))
    }
    const reset = () => set('0', '0')

    listen.addEventListener('pointermove', move)
    listen.addEventListener('pointerleave', reset)
    cleanUp = () => {
      listen.removeEventListener('pointermove', move)
      listen.removeEventListener('pointerleave', reset)
    }
  })

  onBeforeUnmount(() => cleanUp?.())
}

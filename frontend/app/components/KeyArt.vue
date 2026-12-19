<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import type { GamePageContent } from '~/types/content'

/** Visuel d'en-tête d'un jeu : une fenêtre oblique devant la scène floutée. */
const props = defineProps<{ game: GamePageContent }>()

const label = computed(() => {
  const alt = props.game.keyVisual?.alt
  return stegaClean(alt ? `Visuel ${props.game.name} : ${alt}` : `Visuel ${props.game.name}`)
})

const focus = computed(() => ({
  '--focus-x': `${props.game.keyArtFocus.x}%`,
  '--focus-y': `${props.game.keyArtFocus.y}%`,
}))

const root = useTemplateRef<HTMLElement>('root')
usePointerShift(root, (element) => {
  const header = element.closest<HTMLElement>('.t-hero')
  return header ? { listen: header, measure: header, apply: element } : undefined
})
</script>

<template>
  <div
    ref="root"
    class="keyart"
    role="img"
    :aria-label="label"
    :style="focus"
  >
    <ResponsivePicture
      class="ka-bg"
      :desktop="game.scene.desktop"
      :mobile="game.scene.mobile"
      :desktop-widths="[640, 880]"
      :mobile-widths="[480, 880]"
      sizes="(min-width: 860px) 60vw, 100vw"
      alt=""
    />
    <i class="ka-edge" />
    <ResponsivePicture
      class="ka-win"
      :desktop="game.keyVisual?.desktop"
      :mobile="game.keyVisual?.mobile"
      :desktop-widths="[640, 960, 1280]"
      :mobile-widths="[480, 800, 960]"
      sizes="(min-width: 860px) 45vw, 100vw"
      alt=""
      priority
    />
    <p
      v-if="game.isConcept"
      class="concept"
    >
      <i />Concept · visuel à produire
    </p>
  </div>
</template>

<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import type { GameCard } from '~/types/content'

/** Affiche d'un jeu : décor, mot vertical, sujet détouré et tag, à des profondeurs différentes. */
const props = defineProps<{ game: GameCard }>()

const layers = computed(() => props.game.layers?.desktop)

/** Largeur d'une carte selon la grille : 4, 2 puis 1 par ligne. */
const sizes = '(min-width: 1100px) 25vw, (min-width: 560px) 50vw, 100vw'
const widths = [320, 480, 640, 880]

const lines = computed(() => splitTitle(props.game.name))
const nameSize = computed(() => titleSize(lines.value, 31))

const title = useTemplateRef<HTMLElement>('title')
useFit(title)

const art = useTemplateRef<HTMLElement>('art')
usePointerShift(art, (element) => {
  const poster = element.closest<HTMLElement>('.poster')
  return poster ? { listen: poster, measure: element, apply: poster } : undefined
})
</script>

<template>
  <div
    ref="art"
    class="art"
  >
    <div class="win">
      <ResponsiveImage
        class="bg"
        :image="layers?.bg"
        :widths="widths"
        :sizes="sizes"
        alt=""
      />
      <ResponsiveImage
        class="bgc"
        :image="layers?.bgc"
        :widths="widths"
        :sizes="sizes"
        alt=""
      />
      <b
        class="word"
        :data-side="stegaClean(game.wordSide)"
        :style="{ '--word-scale': game.wordScale }"
        aria-hidden="true"
      >{{ game.verticalWord }}</b>
      <ResponsiveImage
        class="mid"
        :image="layers?.mid"
        :widths="widths"
        :sizes="sizes"
        alt=""
      />
    </div>
    <div class="cut">
      <ResponsiveImage
        class="fg"
        :image="layers?.fg"
        :widths="widths"
        :sizes="sizes"
      />
      <ResponsiveImage
        class="fgc"
        :image="layers?.fgc"
        :widths="widths"
        :sizes="sizes"
        alt=""
      />
    </div>
    <span
      class="tag"
      :data-position="stegaClean(game.tagPosition)"
      aria-hidden="true"
    >{{ game.handTag }}</span>
    <span
      class="open"
      aria-hidden="true"
    >
      <UcIcon name="arrow-up-right" />
    </span>
    <div class="foot">
      <h3
        ref="title"
        class="big"
        :style="{ '--title-size': `${nameSize}cqw` }"
      >
        <span
          v-for="line in lines"
          :key="line"
        >{{ line }}</span>
      </h3>
    </div>
  </div>
</template>

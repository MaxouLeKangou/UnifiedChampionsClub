<script setup lang="ts">
import type { HeroContent, UpcomingMatch } from '~/types/content'

const props = defineProps<{
  hero: HeroContent
  nextMatch?: UpcomingMatch
  twitchUrl?: string | null
}>()

/** Le bandeau vertical répète le nom assez de fois pour couvrir la hauteur. */
const edgeText = 'Unified Champions Club · '.repeat(7)

const wall = useTemplateRef<HTMLElement>('wall')
useFit(wall)

const streamUrl = computed(() => props.nextMatch?.streamUrl ?? props.twitchUrl)
</script>

<template>
  <header
    id="top"
    class="hero"
  >
    <div
      class="dots"
      aria-hidden="true"
    />
    <p
      ref="wall"
      class="wall"
      data-scroll
      data-scroll-speed="-0.3"
      aria-hidden="true"
    >
      <span>
        <i
          v-for="(letter, index) in hero.wallWord"
          :key="index"
          :style="{ '--n': index }"
        >{{ letter }}</i>
      </span>
    </p>
    <div
      class="edge"
      aria-hidden="true"
    >
      <p>{{ edgeText }}</p>
    </div>
    <SiteNav home />
    <ResponsivePicture
      class="shot"
      :desktop="hero.image"
      :mobile="hero.imageMobile"
      :desktop-widths="[960, 1280, 1600]"
      :mobile-widths="[480, 640, 800]"
      sizes="100vw"
      priority
      :speed="-0.12"
    />
    <span
      class="tag h1"
      aria-hidden="true"
      data-scroll
      data-scroll-speed="0.14"
    >{{ hero.handTag }}</span>
    <h1
      class="big"
      data-scroll
      data-scroll-speed="0.09"
    >
      <span><b>{{ hero.title }}</b></span>
      <span><b><em class="serif">{{ hero.accent }}</em> {{ hero.titleEnd }}</b></span>
    </h1>
    <NextMatch
      v-if="nextMatch"
      :match="nextMatch"
      :stream-url="streamUrl"
      data-scroll
      data-scroll-speed="0.09"
    />
  </header>
</template>

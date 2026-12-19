<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import type { ImageField } from '~/types/content'

/**
 * Deux cadrages d'un même visuel : la version mobile par défaut, la version
 * bureau à partir de 860 px.
 */
const props = withDefaults(defineProps<{
  desktop: ImageField | null | undefined
  mobile: ImageField | null | undefined
  desktopWidths: number[]
  mobileWidths: number[]
  sizes: string
  alt?: string
  /** Visuel du premier écran : chargé tout de suite et préchargé. */
  priority?: boolean
  /** Vitesse de parallaxe de l’image au défilement. */
  speed?: number
}>(), {
  alt: undefined,
  priority: false,
  speed: undefined,
})

const { sources } = useSanityImage()
const wide = computed(() => sources(props.desktop, props.desktopWidths))
const narrow = computed(() => sources(props.mobile, props.mobileWidths) ?? wide.value)
const focus = computed(() => focusPosition((props.mobile ?? props.desktop)?.hotspot))

const preloads = [
  { source: narrow.value, media: 'not all and (min-width: 860px)' },
  { source: wide.value, media: '(min-width: 860px)' },
]

useHead({
  link: props.priority
    ? preloads.flatMap(({ source, media }) => source
        ? [{ rel: 'preload' as const, as: 'image' as const, imagesrcset: source.srcset, imagesizes: props.sizes, media, fetchpriority: 'high' as const }]
        : [])
    : [],
})
</script>

<template>
  <picture v-if="narrow">
    <source
      v-if="wide"
      media="(min-width: 860px)"
      :srcset="wide.srcset"
      :sizes="sizes"
    >
    <img
      :src="narrow.src"
      :srcset="narrow.srcset"
      :sizes="sizes"
      :width="narrow.width"
      :height="narrow.height"
      :alt="stegaClean(alt ?? desktop?.alt ?? '')"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      :style="focus ? { '--focus': focus } : undefined"
      decoding="async"
      :data-scroll="speed ? '' : undefined"
      :data-scroll-speed="speed"
    >
  </picture>
</template>

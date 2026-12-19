<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import type { ImageField } from '~/types/content'

const props = withDefaults(defineProps<{
  image: ImageField | null | undefined
  /** Largeurs proposées au navigateur, en pixels. */
  widths: number[]
  sizes: string
  alt?: string
  loading?: 'lazy' | 'eager'
}>(), {
  alt: undefined,
  loading: 'lazy',
})

const { sources } = useSanityImage()
const source = computed(() => sources(props.image, props.widths))
const focus = computed(() => focusPosition(props.image?.hotspot))
</script>

<template>
  <img
    v-if="source"
    :src="source.src"
    :srcset="source.srcset"
    :sizes="sizes"
    :width="source.width"
    :height="source.height"
    :alt="stegaClean(alt ?? image?.alt ?? '')"
    :loading="loading"
    :style="focus ? { '--focus': focus } : undefined"
    decoding="async"
  >
</template>

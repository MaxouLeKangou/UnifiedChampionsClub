<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import type { ProductContent } from '~/types/content'

const props = defineProps<{
  product: ProductContent
  delay?: number
  /** Niveau du titre : « h2 » quand la grille suit directement le titre de la page. */
  heading?: 'h2' | 'h3'
}>()

const widths = [360, 540, 720]
const sizes = '(min-width: 860px) 25vw, 50vw'
const status = computed(() => productStatuses[stegaClean(props.product.status)])
</script>

<template>
  <Reveal
    as="li"
    class="product"
    :delay="delay"
  >
    <NuxtLink :to="`/shop/${stegaClean(product.slug)}`">
      <div class="product__media">
        <ResponsiveImage
          :image="product.modelPhoto"
          :widths="widths"
          :sizes="sizes"
        />
        <ResponsiveImage
          class="alt"
          :image="product.detailPhoto"
          :widths="widths"
          :sizes="sizes"
          alt=""
          aria-hidden="true"
        />
        <span class="badge">{{ status }}</span>
      </div>
      <div class="product__info">
        <component
          :is="heading ?? 'h3'"
          class="label"
        >
          {{ product.name }}
        </component>
        <p class="meta">
          {{ product.subtitle }}<span v-if="product.sizes.length"> · {{ formatSizes(product.sizes) }}</span>
        </p>
        <p class="price">
          {{ formatPrice(product.price) }}
        </p>
      </div>
    </NuxtLink>
  </Reveal>
</template>

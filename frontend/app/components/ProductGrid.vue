<script setup lang="ts">
import type { ProductContent } from '~/types/content'

defineProps<{
  products: ProductContent[]
  heading?: 'h2' | 'h3'
}>()
</script>

<template>
  <ul class="shop">
    <ProductCard
      v-for="(product, index) in products"
      :key="product._id"
      :product="product"
      :delay="index * 0.12"
      :heading="heading"
    />
  </ul>
</template>

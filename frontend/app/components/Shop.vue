<script setup lang="ts">
import type { ProductContent, ShopSectionContent } from '~/types/content'

defineProps<{
  content: ShopSectionContent | null
  products: ProductContent[]
  openingDate?: string | null
  discordUrl?: string | null
}>()
</script>

<template>
  <section
    id="shop"
    class="section section--paper"
    data-theme="light"
  >
    <SectionHead
      :title="content?.title ?? ''"
      :accent="content?.accent"
      :subtitle="content?.subtitle"
    />
    <p
      v-if="content?.note"
      class="note"
    >
      {{ content.note }}
    </p>
    <ProductGrid :products="products" />
    <ShopAnnouncement
      :opening-date="openingDate"
      :announcement="content?.announcement"
      :discord-url="discordUrl"
    />
  </section>
</template>

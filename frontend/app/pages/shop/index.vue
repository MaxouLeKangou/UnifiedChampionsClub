<script setup lang="ts">
import { productsQuery } from '~/queries/shop'

definePageMeta({ middleware: 'shop' })

const { data } = await useSanityQuery(productsQuery)
const { data: settings } = await useSiteSettings()

const section = computed(() => data.value?.shopSection)

usePageSeo({ title: () => 'La boutique' })
</script>

<template>
  <div>
    <PageHeader
      :title="section?.title ?? ''"
      :accent="section?.accent"
    >
      <p
        v-if="section?.subtitle"
        class="thin"
      >
        {{ section.subtitle }}
      </p>
    </PageHeader>
    <main
      id="content"
      class="section section--paper"
      data-theme="light"
    >
      <p
        v-if="section?.note"
        class="note"
      >
        {{ section.note }}
      </p>
      <ProductGrid
        :products="data?.products ?? []"
        heading="h2"
      />
      <ShopAnnouncement
        :opening-date="settings?.shopOpeningDate"
        :announcement="section?.announcement"
        :discord-url="settings?.discordUrl"
      />
    </main>
  </div>
</template>

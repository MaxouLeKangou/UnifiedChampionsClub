<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import { legalPageQuery } from '~/queries/legal'

const props = defineProps<{ slug: 'legal' | 'privacy' | 'terms' }>()

const { data } = await useSanityQuery(legalPageQuery, { slug: props.slug })

const page = data.value
if (!page) throw createError({ statusCode: 404, statusMessage: 'Page introuvable', fatal: true })

// « data » est relu à chaque rendu pour que l'aperçu du Studio se mette à jour.
const current = computed(() => data.value ?? page)

usePageSeo({
  title: () => current.value.title,
  noindex: () => isFictive(current.value),
})
</script>

<template>
  <div>
    <PageHeader :title="current.title">
      <p
        v-if="current.updatedAt"
        class="thin"
      >
        Mise à jour le {{ formatFullDate(stegaClean(current.updatedAt)) }}
      </p>
    </PageHeader>
    <main
      id="content"
      class="section section--paper legal-text"
      data-theme="light"
    >
      <SanityContent :value="current.body" />
    </main>
  </div>
</template>

<script setup lang="ts">
import type { NewsEntry, NewsSectionContent } from '~/types/content'

const props = defineProps<{
  content: NewsSectionContent | null
  entries: NewsEntry[]
  /** Lien des actus qui n'en ont pas. */
  fallbackUrl: string
}>()

const selection = computed(() => selectNews(props.entries))
</script>

<template>
  <section
    v-if="selection.lead"
    id="news"
    class="section section--paper news"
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
    <div class="news__grid">
      <NewsLead
        :entry="selection.lead"
        :fallback-url="fallbackUrl"
      />
      <ul class="news__list">
        <NewsItem
          v-for="(entry, index) in selection.others"
          :key="entry._id"
          :entry="entry"
          :fallback-url="fallbackUrl"
          :delay="index * 0.1"
        />
      </ul>
    </div>
  </section>
</template>

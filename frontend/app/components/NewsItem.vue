<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import type { NewsEntry } from '~/types/content'

const props = defineProps<{
  entry: NewsEntry
  fallbackUrl: string
  delay?: number
}>()

const date = computed(() => props.entry.eventDate ?? props.entry.deadline ?? props.entry.publishedAt)
</script>

<template>
  <Reveal
    as="li"
    type="right"
    :delay="delay"
  >
    <a
      :href="entry.ctaUrl ?? fallbackUrl"
      target="_blank"
      rel="noopener"
    >
      <time
        v-if="date"
        :datetime="date"
      >
        <b class="label">{{ newsDateParts(date).day }}</b>
        <span>{{ newsDateParts(date).month }}</span>
      </time>
      <p>
        <span class="kind">
          <UcIcon :name="newsKinds[stegaClean(entry.kind)].icon" />
          {{ newsKinds[stegaClean(entry.kind)].label }}
        </span>
        <b class="label">{{ entry.title }}</b>
      </p>
      <em class="status">{{ newsStatuses[entry.status] }}</em>
      <UcIcon
        name="arrow-up-right"
        class="go"
      />
    </a>
  </Reveal>
</template>

<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import type { NewsEntry } from '~/types/content'

const props = defineProps<{
  entry: NewsEntry
  fallbackUrl: string
}>()

const lines = computed(() => splitTitle(props.entry.title))
/** Corps maximal du titre, repris de la maquette (en cqw). */
const size = computed(() => titleSize(lines.value, 15))

const when = computed(() => {
  if (props.entry.deadline) return `Jusqu’au ${formatLongDate(props.entry.deadline)}`
  if (props.entry.eventDate) return `Le ${formatLongDate(props.entry.eventDate)}`
  return null
})
</script>

<template>
  <Reveal
    as="article"
    type="card"
    class="news__lead"
    data-theme="dark"
  >
    <span
      v-if="entry.handTag"
      class="tag"
      aria-hidden="true"
    >{{ entry.handTag }}</span>
    <p class="kind">
      <UcIcon :name="newsKinds[stegaClean(entry.kind)].icon" />
      {{ newsKinds[stegaClean(entry.kind)].label }}
      <em class="status">{{ newsStatuses[entry.status] }}</em>
    </p>
    <h3
      class="label"
      :style="{ '--title-size': `${size}cqw` }"
    >
      <span
        v-for="line in lines"
        :key="line"
      >{{ line }}</span>
    </h3>
    <p
      v-if="when"
      class="when"
    >
      <UcIcon name="clock" />
      {{ when }}
    </p>
    <p
      v-if="entry.summary"
      class="text"
    >
      {{ entry.summary }}
    </p>
    <Button
      :href="entry.ctaUrl ?? fallbackUrl"
      icon="arrow-up-right"
    >
      {{ entry.ctaLabel ?? 'En savoir plus' }}
    </Button>
  </Reveal>
</template>

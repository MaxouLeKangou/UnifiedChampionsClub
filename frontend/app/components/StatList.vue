<script setup lang="ts">
import type { StatContent } from '~/types/content'
import { iconNames, type IconName } from '~~/config/icons'

const props = defineProps<{
  stats: StatContent[]
  gamesCount: number
}>()

const toIcon = (name: string): IconName => iconNames.find(known => known === name) ?? 'trophy'

const figures = computed(() => props.stats.map(stat => ({
  key: stat._key,
  label: stat.label,
  icon: toIcon(stat.icon),
  value: stat.source === 'gameCount' ? String(props.gamesCount) : stat.value,
})))
</script>

<template>
  <dl class="stats">
    <Reveal
      v-for="(figure, index) in figures"
      :key="figure.key"
      class="stat"
      :delay="index * 0.12"
      call="uc-stat"
    >
      <UcIcon
        :name="figure.icon"
        class="lead"
      />
      <dt class="big">
        {{ figure.value }}
      </dt>
      <dd>{{ figure.label }}</dd>
    </Reveal>
  </dl>
</template>

<script setup lang="ts">
import type { StatContent } from '~/types/content'
import { iconNames, type IconName } from '~~/config/icons'

const props = defineProps<{
  stats: StatContent[]
  gamesCount: number
}>()

const toIcon = (name: string): IconName => iconNames.find(known => known === name) ?? 'trophy'

/** Durée du compte, en millisecondes. */
const countDuration = 1400

/** Chiffres en cours de compte, par statistique. */
const counting = reactive<Record<string, string>>({})
const counted = new Set<string>()

// Émis par Locomotive Scroll quand un bloc entre à l'écran : un seul compte.
function onEnter(event: Event) {
  const key = (event as CustomEvent<{ target: HTMLElement }>).detail.target.dataset.statKey
  const figure = figures.value.find(known => known.key === key)
  if (!figure || counted.has(figure.key)) return
  counted.add(figure.key)

  const start = performance.now()
  const tick = (now: number) => {
    const progress = Math.min((now - start) / countDuration, 1)
    counting[figure.key] = countUp(figure.value, progress)
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

onMounted(() => window.addEventListener('uc-stat', onEnter))
onBeforeUnmount(() => window.removeEventListener('uc-stat', onEnter))

const figures = computed(() => props.stats.map(stat => ({
  key: stat._key,
  label: stat.label,
  icon: toIcon(stat.icon),
  value: stat.source === 'gameCount' ? String(props.gamesCount) : stat.value ?? '',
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
      :data-stat-key="figure.key"
    >
      <UcIcon
        :name="figure.icon"
        class="lead"
      />
      <dt class="big">
        {{ counting[figure.key] ?? figure.value }}
      </dt>
      <dd>{{ figure.label }}</dd>
    </Reveal>
  </dl>
</template>

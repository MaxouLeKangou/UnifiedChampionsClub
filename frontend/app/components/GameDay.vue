<script setup lang="ts">
import type { GameDayContent, UpcomingMatch } from '~/types/content'

const props = defineProps<{
  content: GameDayContent | null
  matches: UpcomingMatch[]
  twitchUrl?: string | null
}>()

const words = computed(() => splitWords(props.content?.title || 'Game day'))
const size = computed(() => titleSize(words.value, 31))
const schedule = computed(() => nextMatchPerGame(props.matches))
const ResponsiveImage = resolveComponent('ResponsiveImage')
</script>

<template>
  <section id="gameday">
    <div
      class="deco"
      aria-hidden="true"
    >
      <i class="o1" /><i class="o2" /><i class="x x1" /><i class="x x2" /><i class="x x3" />
    </div>
    <div class="squad">
      <Reveal
        v-if="content?.handTag"
        as="span"
        type="wipe"
        class="tag"
        aria-hidden="true"
      >
        {{ content.handTag }}
      </Reveal>
      <Reveal
        :as="ResponsiveImage"
        type="rise"
        :delay="0.05"
        data-scroll-speed="0.05"
        :image="content?.image"
        :widths="[480, 720, 905]"
        sizes="(min-width: 860px) 55vw, 100vw"
      />
      <h2
        class="big"
        :style="{ '--title-size': `${size}cqw` }"
      >
        <Reveal
          v-for="(word, index) in words"
          :key="index"
          as="span"
          type="mask"
          :delay="index * 0.14"
        >
          {{ word }}
        </Reveal>
      </h2>
    </div>
    <MatchSchedule
      :tagline="content?.tagline"
      :matches="schedule"
      :twitch-url="twitchUrl"
    />
  </section>
</template>

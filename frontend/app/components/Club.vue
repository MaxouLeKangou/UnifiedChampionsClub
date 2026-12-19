<script setup lang="ts">
import type { ClubContent, StatContent } from '~/types/content'

defineProps<{
  content: ClubContent
  stats: StatContent[]
  gamesCount: number
}>()

const heading = useTemplateRef<HTMLElement>('heading')
useFit(heading)
</script>

<template>
  <section
    id="club"
    class="section section--paper"
    data-theme="light"
  >
    <div class="words">
      <Reveal type="mask">
        <h2
          ref="heading"
          class="big"
        >
          <span>{{ content.title }}</span>
          <span class="thin">{{ content.accent }}</span>
        </h2>
      </Reveal>
      <Reveal
        v-for="(paragraph, index) in content.paragraphs"
        :key="index"
        as="p"
        :delay="index * 0.12"
      >
        {{ paragraph }}
      </Reveal>
      <StatList
        :stats="stats"
        :games-count="gamesCount"
      />
    </div>
    <Reveal
      as="figure"
      type="photo"
    >
      <ResponsiveImage
        data-scroll
        data-scroll-speed="0.06"
        :image="content.image"
        :widths="[360, 520, 800]"
        sizes="(min-width: 860px) 40vw, 90vw"
      />
      <Reveal
        v-if="content.caption"
        as="figcaption"
        type="wipe"
        :delay="0.55"
        data-scroll-speed="0.14"
        class="tag"
      >
        {{ content.caption }}
      </Reveal>
    </Reveal>
  </section>
</template>

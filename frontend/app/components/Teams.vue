<script setup lang="ts">
import type { GameCard, UpcomingMatch } from '~/types/content'

defineProps<{
  title: string
  accent?: string
  subtitle?: string | null
  note?: string | null
  games: GameCard[]
  matches: UpcomingMatch[]
}>()
</script>

<template>
  <section
    id="teams"
    class="section"
  >
    <SectionHead
      :title="title"
      :accent="accent"
      :subtitle="subtitle"
    />
    <p
      v-if="note"
      class="note"
    >
      {{ note }}
    </p>
    <div class="posters">
      <GamePoster
        v-for="(game, index) in games"
        :key="game._id"
        :game="game"
        :next-match="nextMatchOfGame(matches, game._id)"
        :delay="index * 0.12"
        :speed="index % 2 ? -0.02 : 0.035"
      />
    </div>
  </section>
</template>

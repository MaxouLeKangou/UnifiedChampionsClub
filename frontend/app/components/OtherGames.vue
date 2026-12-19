<script setup lang="ts">
defineProps<{ games: { _id: string, name: string, slug: string }[] }>()

const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
  <nav
    v-if="games.length"
    class="others"
    aria-label="Autres jeux"
  >
    <Reveal
      v-for="(game, index) in games"
      :key="game._id"
      :as="NuxtLink"
      type="right"
      :delay="index * 0.08"
      :to="`/teams/${game.slug}`"
    >
      {{ game.name }}
      <UcIcon name="arrow-long-right" />
    </Reveal>
  </nav>
</template>

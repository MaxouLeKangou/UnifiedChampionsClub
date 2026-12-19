<script setup lang="ts">
import type { UpcomingMatch } from '~/types/content'

defineProps<{
  match: UpcomingMatch
  streamUrl?: string | null
}>()
</script>

<template>
  <div class="next">
    <p class="vs">
      <em class="serif">vs.</em> <b>{{ match.opponent }}</b>
    </p>
    <p>{{ match.gameName }} · {{ formatMatchDate(match.startsAt).toLowerCase() }}</p>
    <Button
      v-if="streamUrl"
      :href="streamUrl"
      icon="play"
    >
      Voir le match
    </Button>
  </div>
</template>

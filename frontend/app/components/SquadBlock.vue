<script setup lang="ts">
import type { SquadContent } from '~/types/content'

const props = defineProps<{
  squad: SquadContent
  /** « Équipe 1 », « Équipe 2 »… ou « Équipe unique ». */
  rank: string
}>()

/** Une ligne de cinq au plus ; les petits effectifs gardent des cartes mesurées. */
const columns = computed(() => Math.min(Math.max(props.squad.players.length, 1), 5))
</script>

<template>
  <section
    :id="squad.slug"
    class="players"
  >
    <div class="sq-head">
      <Reveal
        as="h2"
        type="mask"
        class="big"
      >
        <span class="thin">{{ squad.prefix }}</span> {{ squad.name }}
      </Reveal>
      <p class="lvl">
        <b>{{ rank }}</b><span>{{ squad.level }}</span>
      </p>
      <p
        v-if="squad.nextMatch"
        class="t-next"
      >
        <b>vs. {{ squad.nextMatch.opponent }}</b>
        <span>{{ formatMatchDate(squad.nextMatch.startsAt) }}</span>
      </p>
    </div>
    <ul
      v-if="squad.players.length"
      :class="{ short: columns <= 3 }"
      :style="{ '--columns': columns }"
    >
      <Reveal
        v-for="(player, index) in squad.players"
        :key="player._id"
        as="li"
        type="card"
        :delay="index * 0.1"
      >
        <PlayerCard :player="player" />
      </Reveal>
    </ul>
    <p
      v-else
      class="note"
    >
      L’effectif arrive bientôt.
    </p>
  </section>
</template>

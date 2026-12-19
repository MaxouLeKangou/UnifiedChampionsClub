<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import type { GameCard, UpcomingMatch } from '~/types/content'

const props = defineProps<{
  game: GameCard
  nextMatch?: UpcomingMatch
  delay?: number
  speed?: number
}>()

const NuxtLink = resolveComponent('NuxtLink')
const id = useId()
const describedBy = `${id}-squads ${id}-match`

const squadNames = computed(() => props.game.squads.map(squad => squad.name).join(' · '))
</script>

<template>
  <!-- Toute la carte est un lien vers la page du jeu. -->
  <Reveal
    :as="NuxtLink"
    type="card"
    :delay="delay"
    :data-scroll-speed="speed"
    class="poster"
    :class="stegaClean(game.tone)"
    :to="`/teams/${game.slug}`"
    :aria-label="`Voir l’équipe ${game.name}`"
    :aria-describedby="describedBy"
  >
    <PosterArt :game="game" />
    <p
      :id="`${id}-squads`"
      class="squads-line"
    >
      <template v-if="game.squads.length">
        <b>{{ countLabel(game.squads.length, 'équipe') }}</b>{{ squadNames }}
      </template>
    </p>
    <p
      v-if="game.isConcept"
      class="concept"
    >
      <i />Concept · visuel à produire
    </p>
    <div class="under">
      <p
        :id="`${id}-match`"
        class="vs"
      >
        <template v-if="nextMatch">
          <b>vs. {{ nextMatch.opponent }}</b><span>{{ formatMatchDate(nextMatch.startsAt) }}</span>
        </template>
        <b v-else>Calendrier à venir</b>
      </p>
      <p
        class="go"
        aria-hidden="true"
      >
        <b>Voir l’équipe</b>
        <UcIcon name="arrow-long-right" />
      </p>
    </div>
  </Reveal>
</template>

<script setup>
import { teamCount } from '~/data/games'

defineProps({ game: { type: Object, required: true } })

const layer = (game, name) => `/img/l-${game.key}-${name}.webp`
</script>

<template>
  <NuxtLink class="poster" :class="[game.tone, game.key]" :to="`/teams/${game.slug}`" :aria-label="`Voir l’équipe ${game.name}`">
    <div class="art">
      <div class="win">
        <img class="bg" :src="layer(game, 'bg')" alt="" loading="lazy">
        <img class="bgc" :src="layer(game, 'bgc')" alt="" loading="lazy">
        <b class="word" aria-hidden="true">{{ game.word }}</b>
        <img class="mid" :src="layer(game, 'mid')" alt="" loading="lazy">
        <img class="sp s0" src="/img/sparks0.webp" alt="" loading="lazy">
        <img class="sp s1" src="/img/sparks1.webp" alt="" loading="lazy">
      </div>
      <div class="cut">
        <img class="fg" :src="layer(game, 'fg')" :alt="game.alt" loading="lazy">
        <img class="fgc" :src="layer(game, 'fgc')" alt="" loading="lazy">
      </div>
      <span class="tag" aria-hidden="true">{{ game.handTag }}</span>
      <span class="open" aria-hidden="true"><Ico name="arrow-up-right" /></span>
      <div class="foot"><h3 class="big fit"><span v-for="line in game.title" :key="line">{{ line }}</span></h3></div>
    </div>
    <p class="squads-line"><b>{{ teamCount(game) }}</b>{{ game.squads.map((squad) => `UC ${squad.name}`).join(' · ') }}</p>
    <p class="concept"><i />Concept · visuel à produire</p>
    <div class="under">
      <p class="vs"><b>vs. [Adversaire]</b><span>{{ game.next.day }} {{ game.next.time }}</span></p>
      <p class="go" aria-hidden="true"><b>Voir l’équipe</b><Ico name="arrow-long-right" /></p>
    </div>
  </NuxtLink>
</template>

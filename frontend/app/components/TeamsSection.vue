<script setup>
import { games } from '~/data/games'
</script>

<template>
  <section id="teams" class="section">
    <div class="head"><h2 class="big"><span class="thin">Les</span> équipes</h2><p class="thin">Quatre jeux, un seul maillot.</p></div>
    <p class="note">Ces visuels sont des bases de travail : des idées et des concepts, à reprendre par des spécialistes de la 3D, de l’illustration, de la photo et du motion.</p>
    <div class="posters">
      <GamePoster v-for="game in games" :key="game.slug" :game="game" />
    </div>
  </section>
</template>

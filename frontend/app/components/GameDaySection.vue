<script setup>
import { games } from '~/data/games'
import { links } from '~/data/links'
</script>

<template>
  <section id="gameday">
    <div class="deco" aria-hidden="true"><i class="o1" /><i class="o2" /><i class="x x1" /><i class="x x2" /><i class="x x3" /></div>
    <div class="squad">
      <span class="tag" aria-hidden="true">c’est ce soir</span>
      <img src="/img/gday.webp" alt="Photo d’illustration : des joueurs fêtent un point" width="905" height="915" loading="lazy">
      <h2 class="big"><span>Game</span><span>day</span></h2>
    </div>
    <div class="schedule">
      <p class="thin">Viens crier avec nous.</p>
      <ol>
        <li v-for="game in games" :key="game.slug">
          <a :href="links.twitch" target="_blank" rel="noopener"><time><b>{{ game.next.day }}</b><span>{{ game.next.time }}</span></time><p><b>{{ game.name }}</b><span>vs. [Adversaire]</span></p><Ico name="arrow-up-right" /></a>
        </li>
      </ol>
      <a class="btn btn--dark" :href="links.twitch" target="_blank" rel="noopener"><Ico name="play" />Suivre sur Twitch</a>
    </div>
  </section>
</template>

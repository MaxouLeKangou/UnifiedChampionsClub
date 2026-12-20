<script setup>
import { links, sections } from '~/data/links'

const word = [...'Champions']
const edge = 'Unified Champions Club · '.repeat(7)
</script>

<template>
  <header id="top" class="hero">
    <div class="dots" aria-hidden="true" />
    <p class="wall fit" aria-hidden="true"><span><i v-for="(letter, i) in word" :key="i" :style="{ '--n': i }">{{ letter }}</i></span></p>
    <div class="edge" aria-hidden="true"><p>{{ edge }}</p></div>
    <nav class="nav" aria-label="Navigation principale">
      <SiteBrand />
      <a v-for="section in sections" :key="section.id" class="link" :href="`#${section.id}`">{{ section.label }}</a>
      <button class="menu" type="button" aria-expanded="false" aria-controls="sheet" aria-label="Ouvrir le menu"><Ico name="bars-3" /></button>
      <a class="chip" href="#top" aria-label="Haut de page"><img src="/img/lion.webp" alt=""></a>
    </nav>
    <picture class="shot">
      <source media="(max-width:860px)" srcset="/img/hero-m.webp">
      <img src="/img/hero.webp" fetchpriority="high" alt="Photo d’illustration : des joueurs fêtent un point autour d’un PC">
    </picture>
    <span class="tag h1" aria-hidden="true">game time</span>
    <h1 class="big"><span><b>United</b></span><span><b><em class="serif">to</em> win</b></span></h1>
    <div class="next">
      <p class="vs"><em class="serif">vs.</em> <b>[Adversaire]</b></p>
      <p>Valorant · sam. 16 jan. · 20h30</p>
      <a class="btn" :href="links.twitch" target="_blank" rel="noopener"><Ico name="play" />Voir le match</a>
    </div>
  </header>
</template>

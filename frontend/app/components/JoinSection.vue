<script setup>
import { links } from '~/data/links'
</script>

<template>
  <section id="join" class="section">
    <div class="rings" aria-hidden="true"><i /><i /><i /></div>
    <span class="tag r1" aria-hidden="true">et toi ?</span>
    <h2 class="big"><span>Rejoins</span><span class="thin">le club</span></h2>
    <p>Joueur, caster, monteur, graphiste ou supporter : passe sur le Discord.</p>
    <div class="actions">
      <a class="btn" :href="links.discord" target="_blank" rel="noopener"><Ico name="chat-bubble-left-right" />Rejoindre le Discord</a>
      <a class="btn btn--line" :href="links.instagram" target="_blank" rel="noopener"><Ico name="camera" />Voir Instagram</a>
    </div>
  </section>
</template>

<script setup>
import { links, sections } from '~/data/links'
</script>

<template>
  <div id="sheet" class="sheet" role="dialog" aria-modal="true" aria-label="Menu">
    <button class="menu" type="button" aria-label="Fermer le menu"><Ico name="x-mark" /></button>
    <nav aria-label="Menu">
      <a v-for="(section, i) in sections" :key="section.id" class="big" :style="{ '--i': i }" :href="`#${section.id}`">{{ section.label }}<Ico name="arrow-up-right" /></a>
    </nav>
    <a class="btn" :style="{ '--i': sections.length }" :href="links.discord" target="_blank" rel="noopener"><Ico name="chat-bubble-left-right" />Rejoindre le Discord</a>
  </div>
</template>

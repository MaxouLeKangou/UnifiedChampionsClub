<script setup>
// `to` : lien vers une autre page. Sans lui, le logo ramène en haut de la page.
defineProps({
  to: { type: String, default: null },
  lock: { type: Boolean, default: false },
})

const label = 'Unified Champions Club, accueil'
</script>

<template>
  <NuxtLink v-if="to" :to="to" class="brand" :class="{ 'brand--lock': lock }" :aria-label="label">
    <span>Unified<b>Champions</b></span><em>Club</em>
  </NuxtLink>
  <a v-else href="#top" class="brand" :class="{ 'brand--lock': lock }" :aria-label="label">
    <span>Unified<b>Champions</b></span><em>Club</em>
  </a>
</template>

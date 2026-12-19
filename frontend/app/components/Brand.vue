<script setup lang="ts">
/** Logo en texte : « Unified Champions » sur une ligne, « Club » aligné à droite dessous. */
defineProps<{ lock?: boolean }>()
</script>

<template>
  <NuxtLink
    class="brand"
    :class="{ 'brand--lock': lock }"
    to="/#top"
    aria-label="Unified Champions Club, accueil"
  >
    <span>Unified<b>Champions</b></span>
    <em>Club</em>
  </NuxtLink>
</template>

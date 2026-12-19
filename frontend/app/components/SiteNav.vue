<script setup lang="ts">
/**
 * En-tête flottant. Sur la landing il porte le menu mobile et ramène en haut de
 * page ; ailleurs, le lion ramène à l'accueil.
 */
defineProps<{ home?: boolean }>()
</script>

<template>
  <nav
    class="nav"
    :aria-label="home ? 'Navigation principale' : 'Navigation'"
  >
    <Brand />
    <NuxtLink
      v-for="link in navigationLinks"
      :key="link.hash"
      class="link"
      :to="`/${link.hash}`"
    >
      {{ link.label }}
    </NuxtLink>
    <MobileMenu v-if="home" />
    <NuxtLink
      class="chip"
      :to="home ? '/#top' : '/'"
      :aria-label="home ? 'Haut de page' : 'Accueil'"
    >
      <img
        src="/logos/lion-blanc.svg"
        alt=""
        width="152"
        height="240"
      >
    </NuxtLink>
  </nav>
</template>

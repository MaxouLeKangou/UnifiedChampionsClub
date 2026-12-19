<script setup lang="ts">
/**
 * En-tête flottant. Sur la landing il porte les ancres, le menu mobile et ramène
 * en haut de page ; ailleurs, seuls le logo et le lion, qui ramènent à l'accueil.
 */
defineProps<{ home?: boolean }>()

const links = siteLinks(useShopEnabled())
</script>

<template>
  <nav
    class="nav"
    :aria-label="home ? 'Navigation principale' : 'Navigation'"
  >
    <Brand />
    <template v-if="home">
      <NuxtLink
        v-for="link in links"
        :key="link.hash"
        class="link"
        :to="`/${link.hash}`"
      >
        {{ link.label }}
      </NuxtLink>
    </template>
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

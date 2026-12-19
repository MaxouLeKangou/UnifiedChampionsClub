<script setup lang="ts">
const { data: settings } = await useSiteSettings()
</script>

<template>
  <div>
    <a
      href="#content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-80 focus:bg-paper focus:px-4 focus:py-3 focus:font-bold focus:text-ink"
    >
      Aller au contenu
    </a>
    <i
      class="progress"
      aria-hidden="true"
    />
    <slot />
    <Footer :settings="settings" />
  </div>
</template>

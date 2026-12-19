<script setup lang="ts">
/** En-tête des pages sans visuel : logo, retour à l'accueil et titre. */
defineProps<{
  title: string
  accent?: string
}>()

const heading = useTemplateRef<HTMLElement>('heading')
useFit(heading)
</script>

<template>
  <header class="page-head">
    <SiteNav />
    <h1
      ref="heading"
      class="big"
    >
      <span
        v-if="accent"
        class="thin"
      >{{ accent }}</span> <span>{{ title }}</span>
    </h1>
    <slot />
  </header>
</template>

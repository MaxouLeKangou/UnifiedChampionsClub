<script setup lang="ts">
/** « Les ACTUS » : le mot d'accent en serif fin, le titre en capitales. */
defineProps<{
  title: string
  accent?: string
  subtitle?: string | null
}>()
</script>

<template>
  <div class="head">
    <Reveal
      as="h2"
      type="mask"
      class="big"
    >
      <span class="thin">{{ accent }}</span> {{ title }}
    </Reveal>
    <Reveal
      v-if="subtitle"
      as="p"
      type="wipe"
      :delay="0.25"
      class="thin"
    >
      {{ subtitle }}
    </Reveal>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isMissing = computed(() => props.error.statusCode === 404)
const title = computed(() => (isMissing.value ? 'Page introuvable' : 'Une erreur est survenue'))

useSeoMeta({ title: () => `${title.value} · ${siteName}`, robots: 'noindex, nofollow' })
</script>

<template>
  <main class="error-page">
    <Brand @click="clearError()" />
    <h1 class="big">
      {{ title }}
    </h1>
    <p>{{ isMissing ? 'Cette page n’existe pas, ou plus.' : 'Réessaie dans un instant.' }}</p>
    <Button
      href="/"
      icon="arrow-long-right"
      @click="clearError()"
    >
      Retour à l’accueil
    </Button>
  </main>
</template>

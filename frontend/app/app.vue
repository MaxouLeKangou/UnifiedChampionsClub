<script setup lang="ts">
const { allowIndexing } = useRuntimeConfig().public

useSeoMeta({ robots: allowIndexing ? undefined : 'noindex, nofollow' })
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

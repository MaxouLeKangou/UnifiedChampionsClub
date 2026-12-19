<script setup lang="ts">
import type { IconName } from '~~/config/icons'

const props = defineProps<{
  href: string
  icon?: IconName
  variant?: 'dark' | 'line'
}>()

const isExternal = computed(() => /^https?:/.test(props.href))
</script>

<template>
  <NuxtLink
    class="btn"
    :class="variant && `btn--${variant}`"
    :to="href"
    :external="isExternal"
    :target="isExternal ? '_blank' : undefined"
  >
    <UcIcon
      v-if="icon"
      :name="icon"
    />
    <slot />
  </NuxtLink>
</template>

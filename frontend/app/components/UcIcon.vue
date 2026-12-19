<script setup lang="ts">
import { iconId, type IconName } from '~~/config/icons'

defineProps<{ name: IconName }>()
</script>

<template>
  <Icon
    :name="iconId(name)"
    class="ico"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import type { PlayerContent } from '~/types/content'

/** Un joueur : un pseudo, un rôle et un portrait publié avec son accord. */
const props = defineProps<{ player: PlayerContent }>()

/** Corps maximal du pseudo, en cqw : un pseudo long rétrécit au lieu d'être coupé. */
const size = computed(() => titleSize([props.player.nickname], 14))
</script>

<template>
  <figure class="player">
    <ResponsiveImage
      v-if="player.portrait?.asset"
      :image="player.portrait"
      :widths="[240, 360, 600]"
      sizes="(min-width: 860px) 20vw, 50vw"
    />
    <div
      v-else
      class="player__empty"
      aria-hidden="true"
    />
    <figcaption>
      <b :style="{ '--title-size': `${size}cqw` }">{{ player.nickname }}</b>
      <span>{{ player.role }}</span>
    </figcaption>
  </figure>
</template>

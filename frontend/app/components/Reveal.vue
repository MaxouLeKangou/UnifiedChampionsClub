<script setup lang="ts">
import type { Component } from 'vue'

/**
 * Pose les attributs d'apparition au scroll sur l'élément demandé, sans
 * enveloppe supplémentaire. Sans le script d'animation, rien n'est masqué.
 */
withDefaults(defineProps<{
  as?: string | Component
  type?: 'up' | 'left' | 'right' | 'mask' | 'wipe' | 'pop' | 'rise' | 'photo' | 'card'
  /** Retard en secondes, pour échelonner des éléments voisins. */
  delay?: number
  /** Événement émis sur « window » à l'entrée dans l'écran. */
  call?: string
}>(), {
  as: 'div',
  type: 'up',
  delay: 0,
  call: undefined,
})
</script>

<template>
  <component
    :is="as"
    data-scroll
    data-scroll-class="in"
    :data-scroll-call="call"
    :data-fx="type"
    :style="delay ? { '--d': `${delay}s` } : undefined"
  >
    <slot />
  </component>
</template>

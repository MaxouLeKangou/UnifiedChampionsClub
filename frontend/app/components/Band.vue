<script setup lang="ts">
const props = defineProps<{ words: string[] }>()

/** Le défilement boucle sur deux moitiés identiques, assez longues pour l'écran. */
const repeats = 3
const run = computed(() => Array.from({ length: repeats }, () => props.words).flat())
</script>

<template>
  <div
    class="bandwrap"
    aria-hidden="true"
  >
    <div class="band">
      <div>
        <p
          v-for="half in 2"
          :key="half"
        >
          <template
            v-for="(word, index) in run"
            :key="index"
          >
            <span>{{ word }}</span>
            <UcIcon name="bolt" />
          </template>
        </p>
      </div>
    </div>
  </div>
</template>

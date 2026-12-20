<script setup>
const names = ['Game time', 'United to win', 'Valorant', 'League of Legends', 'Rocket League', 'Mario Kart']
// Trois fois la liste, en deux paragraphes identiques : le bandeau défile sans couture.
const words = [...names, ...names, ...names]
</script>

<template>
  <div class="bandwrap" aria-hidden="true">
    <div class="band">
      <div>
        <p v-for="copy in 2" :key="copy"><template v-for="(word, i) in words" :key="i"><span>{{ word }}</span><Ico name="bolt" /></template></p>
      </div>
    </div>
  </div>
</template>

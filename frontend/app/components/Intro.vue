<script setup lang="ts">
/**
 * « Prêts ? » puis « Game ! » : l'écran se déchire sur la landing. Les
 * animations sont en CSS ; ce composant suspend le défilement pendant ce temps
 * et retient, pour la session, que l'entrée a été vue.
 */
const storageKey = 'ucIntro'
/** Après la dernière animation du hero, en millisecondes. */
const duration = 3800

const preview = usePreview()
const motion = useMotion()
const route = useRoute()

// Uniquement au premier affichage, jamais en revenant sur la landing.
const isShown = ref(!preview.value && (import.meta.server || Boolean(useNuxtApp().isHydrating)))
let timer: ReturnType<typeof setTimeout> | undefined

function finish() {
  if (timer === undefined) return
  clearTimeout(timer)
  timer = undefined
  document.documentElement.classList.add('seen')
  motion?.release('intro')
  isShown.value = false
}

onMounted(() => {
  if (!isShown.value) return
  const isSeen = document.documentElement.classList.contains('seen')
  if (isSeen || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    isShown.value = false
    return
  }

  try {
    sessionStorage.setItem(storageKey, '1')
  }
  catch {
    // Stockage refusé par le navigateur : l'intro rejouera à la prochaine visite.
  }
  motion?.hold('intro')
  timer = setTimeout(finish, duration)
})

// Un lien suivi pendant l'entrée la termine : la page doit y répondre tout de suite.
watch(() => route.hash, (hash) => {
  if (hash && hash !== '#top') finish()
})

onBeforeUnmount(finish)
</script>

<template>
  <div
    v-if="isShown"
    class="intro"
    aria-hidden="true"
    @click="finish"
  >
    <b class="i1">Prêts&nbsp;?</b>
    <b class="i2">Game&nbsp;!</b>
  </div>
</template>

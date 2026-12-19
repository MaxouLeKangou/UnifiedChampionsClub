<script setup lang="ts">
/** Durées de la chorégraphie, en millisecondes. */
const tapDuration = 320
const tapReset = 700

const { data: settings } = useSiteSettings()

const motion = useMotion()
const links = siteLinks(useShopEnabled())
const isOpen = ref(false)
const tapped = ref('')
let isNavigating = false

const wait = (duration: number) => new Promise(resolve => setTimeout(resolve, duration))

// Le lien s'allume, la page saute derrière le volet fermé, puis le volet se
// lève sur la section : on ne voit jamais la page défiler à travers lui.
async function goTo(hash: string) {
  if (tapped.value) return
  tapped.value = hash
  await wait(matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : tapDuration)

  isNavigating = true
  await navigateTo({ path: '/', hash })
  motion?.scrollTo(hash, { immediate: true })
  isOpen.value = false

  await wait(tapReset)
  tapped.value = ''
}

watch(isOpen, open => (open ? motion?.hold('menu') : motion?.release('menu')))

// Rendre le focus au bouton ramènerait la page en haut après une navigation.
function onCloseAutoFocus(event: Event) {
  if (isNavigating) event.preventDefault()
  isNavigating = false
}

// Le menu n'existe pas en bureau : une rotation de tablette le referme.
function closeOnDesktop(query: MediaQueryListEvent) {
  if (query.matches) isOpen.value = false
}

let desktop: MediaQueryList | undefined
onMounted(() => {
  desktop = matchMedia('(min-width: 860px)')
  desktop.addEventListener('change', closeOnDesktop)
})
onBeforeUnmount(() => desktop?.removeEventListener('change', closeOnDesktop))
</script>

<template>
  <DialogRoot v-model:open="isOpen">
    <DialogTrigger
      class="menu"
      aria-label="Ouvrir le menu"
    >
      <UcIcon name="bars-3" />
    </DialogTrigger>
    <DialogPortal>
      <DialogContent
        class="sheet"
        :aria-describedby="undefined"
        @close-auto-focus="onCloseAutoFocus"
      >
        <DialogTitle class="sr-only">
          Menu
        </DialogTitle>
        <DialogClose
          class="menu"
          aria-label="Fermer le menu"
        >
          <UcIcon name="x-mark" />
        </DialogClose>
        <nav aria-label="Menu">
          <a
            v-for="(link, index) in links"
            :key="link.hash"
            class="big"
            :class="{ tap: tapped === link.hash }"
            :style="{ '--i': index }"
            :href="`/${link.hash}`"
            @click.prevent="goTo(link.hash)"
          >
            {{ link.label }}
            <UcIcon name="arrow-up-right" />
          </a>
        </nav>
        <Button
          v-if="settings?.discordUrl"
          :href="settings.discordUrl"
          icon="chat-bubble-left-right"
          :style="{ '--i': links.length }"
        >
          Rejoindre le Discord
        </Button>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

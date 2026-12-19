<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import { gamePageQuery } from '~/queries/game'

const route = useRoute()
const { data } = await useSanityQuery(gamePageQuery, { slug: String(route.params.game) })
const { data: settings } = await useSiteSettings()

const game = data.value?.game
if (!game) throw createError({ statusCode: 404, statusMessage: 'Jeu introuvable', fatal: true })

// « data » est relu à chaque rendu pour que l'aperçu du Studio se mette à jour.
const current = computed(() => data.value?.game ?? game)

const rank = (index: number) => (current.value.squads.length > 1 ? `Équipe ${index + 1}` : 'Équipe unique')

usePageSeo({
  title: () => current.value.name,
  // L'image choisie dans le Studio, sinon le visuel du jeu.
  image: () => (current.value.seo?.ogImage?.asset ? current.value.seo.ogImage : current.value.keyVisual?.desktop),
})
</script>

<template>
  <div
    class="team"
    :class="stegaClean(current.tone)"
  >
    <TeamHero
      :game="current"
      :twitch-url="settings?.twitchUrl"
      :discord-url="settings?.discordUrl"
    />
    <main id="content">
      <SquadBlock
        v-for="(squad, index) in current.squads"
        :key="squad._id"
        :squad="squad"
        :rank="rank(index)"
      />
      <OtherGames :games="data?.otherGames ?? []" />
    </main>
  </div>
</template>

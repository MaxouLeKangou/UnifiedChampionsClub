<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import { landingQuery } from '~/queries/landing'

// Boutique fermée : ses produits ne sont même pas envoyés au navigateur.
const shopEnabled = useShopEnabled()
const { data } = await useSanityQuery(landingQuery, { shopEnabled })
const { data: settings } = await useSiteSettings()

const homepage = computed(() => data.value?.homepage)
const games = computed(() => data.value?.games ?? [])
const matches = computed(() => data.value?.matches ?? [])
const news = computed(() => data.value?.news ?? [])

/** L’ordre des sections se compare : sans les caractères invisibles de l’aperçu. */
const sections = computed(() => stegaClean(homepage.value?.sectionOrder ?? []))
const nextMatch = computed(() => matches.value[0])
/** Le bandeau reprend les accroches, puis le nom de chaque jeu. */
const bandWords = computed(() => [
  ...(homepage.value?.hero?.bandWords ?? []),
  ...games.value.map(game => game.name),
])

useHead({
  title: () => stegaClean(settings.value?.defaultSeo?.title) ?? 'Unified Champions Club',
})
</script>

<template>
  <div>
    <Intro />
    <Hero
      v-if="homepage?.hero"
      :hero="homepage.hero"
      :next-match="nextMatch"
      :twitch-url="settings?.twitchUrl"
    />
    <Band :words="bandWords" />

    <main id="content">
      <template
        v-for="section in sections"
        :key="section"
      >
        <News
          v-if="section === 'news'"
          :content="homepage?.newsSection ?? null"
          :entries="news"
          :fallback-url="settings?.discordUrl ?? ''"
        />
        <Teams
          v-else-if="section === 'teams'"
          :title="homepage?.teamsHeading?.title ?? ''"
          :accent="homepage?.teamsHeading?.accent"
          :subtitle="homepage?.teamsSubtitle"
          :note="homepage?.teamsNote"
          :games="games"
          :matches="matches"
        />
        <Shop
          v-else-if="section === 'shop' && shopEnabled"
          :content="homepage?.shopSection ?? null"
          :products="data?.products ?? []"
          :opening-date="settings?.shopOpeningDate"
          :discord-url="settings?.discordUrl"
        />
        <GameDay
          v-else-if="section === 'gameDay'"
          :content="homepage?.gameDay ?? null"
          :matches="matches"
          :twitch-url="settings?.twitchUrl"
        />
        <Club
          v-else-if="section === 'club' && homepage?.club"
          :content="homepage.club"
          :stats="homepage.stats ?? []"
          :games-count="games.length"
        />
        <Join
          v-else-if="section === 'join' && homepage?.join"
          :content="homepage.join"
          :discord-url="settings?.discordUrl"
          :instagram-url="settings?.instagramUrl"
        />
      </template>
    </main>
  </div>
</template>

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

/**
 * Les sections sous le hero sont hydratées à leur approche : un tiers d’écran
 * avant, pour que leurs compteurs et leurs titres soient prêts.
 */
const hydrationMargin = { rootMargin: '35% 0px' }

// Sans image de partage dans les réglages, celle du hero.
usePageSeo({
  image: () => (settings.value?.defaultSeo?.ogImage?.asset ? settings.value.defaultSeo.ogImage : homepage.value?.hero?.image),
})

const origin = useSiteUrl('/')
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: () => toJsonLd(organizationData({
      name: siteName,
      url: origin,
      description: stegaClean(settings.value?.defaultSeo?.description) ?? undefined,
      logo: new URL('/logos/lion-violet.svg', origin).href,
      links: stegaClean([settings.value?.discordUrl, settings.value?.twitchUrl, settings.value?.instagramUrl, settings.value?.xUrl]),
    })),
  }],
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
        <LazyNews
          v-if="section === 'news'"
          :hydrate-on-visible="hydrationMargin"
          :content="homepage?.newsSection ?? null"
          :entries="news"
          :fallback-url="settings?.discordUrl ?? ''"
        />
        <LazyTeams
          v-else-if="section === 'teams'"
          :hydrate-on-visible="hydrationMargin"
          :title="homepage?.teamsHeading?.title ?? ''"
          :accent="homepage?.teamsHeading?.accent"
          :subtitle="homepage?.teamsSubtitle"
          :note="homepage?.teamsNote"
          :games="games"
          :matches="matches"
        />
        <LazyShop
          v-else-if="section === 'shop' && shopEnabled"
          :hydrate-on-visible="hydrationMargin"
          :content="homepage?.shopSection ?? null"
          :products="data?.products ?? []"
          :opening-date="settings?.shopOpeningDate"
          :discord-url="settings?.discordUrl"
        />
        <LazyGameDay
          v-else-if="section === 'gameDay'"
          :hydrate-on-visible="hydrationMargin"
          :content="homepage?.gameDay ?? null"
          :matches="matches"
          :twitch-url="settings?.twitchUrl"
        />
        <LazyClub
          v-else-if="section === 'club' && homepage?.club"
          :hydrate-on-visible="hydrationMargin"
          :content="homepage.club"
          :stats="homepage.stats ?? []"
          :games-count="games.length"
        />
        <LazyJoin
          v-else-if="section === 'join' && homepage?.join"
          :hydrate-on-visible="hydrationMargin"
          :content="homepage.join"
          :discord-url="settings?.discordUrl"
          :instagram-url="settings?.instagramUrl"
        />
      </template>
    </main>
  </div>
</template>

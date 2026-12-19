<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import type { GamePageContent } from '~/types/content'

const props = defineProps<{
  game: GamePageContent
  twitchUrl?: string | null
  discordUrl?: string
}>()

const lines = computed(() => splitTitle(props.game.name))

const heading = useTemplateRef<HTMLElement>('heading')
useFit(heading)
</script>

<template>
  <header
    class="t-hero"
    :data-theme="stegaClean(game.tone) === 'paper' ? 'light' : 'dark'"
  >
    <SiteNav />
    <b
      class="t-word"
      aria-hidden="true"
    >{{ game.verticalWord }}</b>
    <KeyArt :game="game" />
    <div class="t-words">
      <span
        class="tag"
        aria-hidden="true"
      >{{ game.handTag }}</span>
      <h1
        ref="heading"
        class="big"
      >
        <span
          v-for="line in lines"
          :key="line"
        >{{ line }}</span>
      </h1>
      <p
        v-if="game.squads.length"
        class="t-squads"
      >
        <b>{{ countLabel(game.squads.length, 'équipe') }}</b>
        <NuxtLink
          v-for="squad in game.squads"
          :key="squad._id"
          :to="{ hash: `#${squad.slug}` }"
        >{{ squad.prefix }} {{ squad.name }}</NuxtLink>
      </p>
      <div class="t-btns">
        <Button
          v-if="twitchUrl"
          :href="twitchUrl"
          icon="play"
        >
          Suivre le match
        </Button>
        <Button
          v-if="discordUrl"
          :href="discordUrl"
          icon="user-plus"
          variant="line"
        >
          Rejoindre l’équipe
        </Button>
      </div>
    </div>
  </header>
</template>

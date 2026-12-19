<script setup lang="ts">
import type { UpcomingMatch } from '~/types/content'

defineProps<{
  tagline?: string | null
  matches: UpcomingMatch[]
  twitchUrl?: string | null
}>()

const Button = resolveComponent('Button')
</script>

<template>
  <div class="schedule">
    <Reveal
      v-if="tagline"
      as="p"
      type="wipe"
      class="thin"
    >
      {{ tagline }}
    </Reveal>
    <p
      v-if="!matches.length"
      class="empty"
    >
      Le calendrier arrive bientôt.
    </p>
    <ol v-else>
      <Reveal
        v-for="(match, index) in matches"
        :key="match._id"
        as="li"
        type="right"
        :delay="index * 0.09"
      >
        <component
          :is="match.streamUrl ?? twitchUrl ? 'a' : 'div'"
          :href="match.streamUrl ?? twitchUrl ?? undefined"
          :target="match.streamUrl ?? twitchUrl ? '_blank' : undefined"
          :rel="match.streamUrl ?? twitchUrl ? 'noopener' : undefined"
          class="row"
        >
          <time :datetime="match.startsAt">
            <b>{{ matchDateParts(match.startsAt).day }}</b>
            <span>{{ matchDateParts(match.startsAt).time }}</span>
          </time>
          <p><b>{{ match.gameName }}</b><span>vs. {{ match.opponent }}</span></p>
          <UcIcon name="arrow-up-right" />
        </component>
      </Reveal>
    </ol>
    <Reveal
      v-if="twitchUrl"
      :as="Button"
      :href="twitchUrl"
      icon="play"
      variant="dark"
    >
      Suivre sur Twitch
    </Reveal>
  </div>
</template>

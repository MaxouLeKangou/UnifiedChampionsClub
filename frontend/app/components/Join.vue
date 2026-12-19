<script setup lang="ts">
import type { JoinContent } from '~/types/content'

defineProps<{
  content: JoinContent
  discordUrl?: string
  instagramUrl?: string | null
}>()

const Button = resolveComponent('Button')

const heading = useTemplateRef<HTMLElement>('heading')
useFit(heading)
</script>

<template>
  <section
    id="join"
    class="section"
  >
    <div
      class="rings"
      aria-hidden="true"
    >
      <i /><i /><i />
    </div>
    <Reveal
      v-if="content.handTag"
      as="span"
      type="pop"
      :delay="0.45"
      class="tag r1"
      aria-hidden="true"
    >
      {{ content.handTag }}
    </Reveal>
    <h2
      ref="heading"
      class="big"
    >
      <Reveal
        as="span"
        type="mask"
      >
        {{ content.title }}
      </Reveal>
      <Reveal
        as="span"
        type="mask"
        :delay="0.16"
        class="thin"
      >
        {{ content.accent }}
      </Reveal>
    </h2>
    <Reveal
      v-if="content.text"
      as="p"
      :delay="0.2"
    >
      {{ content.text }}
    </Reveal>
    <div class="actions">
      <Reveal
        v-if="discordUrl"
        :as="Button"
        :delay="0.3"
        :href="discordUrl"
        icon="chat-bubble-left-right"
      >
        Rejoindre le Discord
      </Reveal>
      <Reveal
        v-if="instagramUrl"
        :as="Button"
        :delay="0.4"
        :href="instagramUrl"
        icon="camera"
        variant="line"
      >
        Voir Instagram
      </Reveal>
    </div>
  </section>
</template>

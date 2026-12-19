<script setup lang="ts">
import type { SettingsContent } from '~/types/content'

const props = defineProps<{ settings: SettingsContent | null | undefined }>()

const footerLinks = siteLinks(useShopEnabled())
  .filter(link => ['#teams', '#shop', '#gameday', '#club'].includes(link.hash))

const socialLinks = computed(() => [
  { label: 'Twitch', url: props.settings?.twitchUrl },
  { label: 'Instagram', url: props.settings?.instagramUrl },
  { label: 'X', url: props.settings?.xUrl },
].flatMap(({ label, url }) => (url ? [{ label, url }] : [])))
</script>

<template>
  <footer>
    <Reveal
      as="p"
      type="mask"
      class="big mega"
      aria-hidden="true"
    >
      Unified Champions
    </Reveal>
    <div class="cols">
      <Reveal class="who-we">
        <img
          src="/logos/lion-blanc.svg"
          alt=""
          width="152"
          height="240"
          loading="lazy"
        >
        <div>
          <Brand lock />
          <p class="about">
            {{ settings?.footerText }}
          </p>
        </div>
      </Reveal>
      <Reveal :delay="0.1">
        <h2 class="label">
          Le site
        </h2>
        <NuxtLink
          v-for="link in footerLinks"
          :key="link.hash"
          :to="`/${link.hash}`"
        >
          {{ link.label }}
        </NuxtLink>
      </Reveal>
      <Reveal :delay="0.2">
        <h2 class="label">
          Nous suivre
        </h2>
        <a
          v-for="link in socialLinks"
          :key="link.label"
          :href="link.url"
          target="_blank"
          rel="noopener"
        >
          {{ link.label }}
          <UcIcon name="arrow-up-right" />
        </a>
      </Reveal>
      <Reveal :delay="0.3">
        <h2 class="label">
          Nous rejoindre
        </h2>
        <a
          v-if="settings?.discordUrl"
          :href="settings.discordUrl"
          target="_blank"
          rel="noopener"
        >
          Discord
          <UcIcon name="arrow-up-right" />
        </a>
      </Reveal>
    </div>
    <p
      v-if="settings?.footerCredits"
      class="legal"
    >
      {{ settings.footerCredits }}
    </p>
  </footer>
</template>

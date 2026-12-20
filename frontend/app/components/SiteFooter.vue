<script setup>
import { links, sections } from '~/data/links'

// `home` : sur l'accueil les liens défilent dans la page, ailleurs ils y ramènent.
const props = defineProps({ home: { type: Boolean, default: false } })

const siteLinks = sections.filter((section) => !['news', 'join'].includes(section.id))
const follow = [
  { label: 'Twitch', url: links.twitch },
  { label: 'Instagram', url: links.instagram },
  { label: 'X', url: links.x },
]
const to = (id) => (props.home ? `#${id}` : `/#${id}`)
</script>

<template>
  <footer>
    <p class="big mega" aria-hidden="true">Unified Champions</p>
    <div class="cols">
      <div class="who-we">
        <img src="/img/lion.webp" alt="">
        <div>
          <SiteBrand lock :to="home ? null : '/'" />
          <p class="about">Le club esport de l’université Marie et Louis Pasteur. On joue ensemble, on s’entraîne ensemble, on fabrique tout ce qui va avec.</p>
        </div>
      </div>
      <div>
        <h4 class="label">Le site</h4>
        <template v-for="section in siteLinks" :key="section.id">
          <a v-if="home" :href="to(section.id)">{{ section.label }}</a>
          <NuxtLink v-else :to="to(section.id)">{{ section.label }}</NuxtLink>
        </template>
      </div>
      <div>
        <h4 class="label">Nous suivre</h4>
        <a v-for="item in follow" :key="item.label" :href="item.url" target="_blank" rel="noopener">{{ item.label }}<Ico name="arrow-up-right" /></a>
      </div>
      <div>
        <h4 class="label">Nous rejoindre</h4>
        <a :href="links.discord" target="_blank" rel="noopener">Discord<Ico name="arrow-up-right" /></a>
      </div>
    </div>
    <p class="legal">Maquette : photos d’illustration (Unsplash, Pexels), visuels des jeux © Riot Games, Psyonix et Nintendo, adversaires, noms des équipes, dates, rosters, produits et prix d’exemple.</p>
  </footer>
</template>

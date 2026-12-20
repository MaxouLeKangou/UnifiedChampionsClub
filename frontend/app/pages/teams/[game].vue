<script setup>
import { games, teamCount } from '~/data/games'
import { links } from '~/data/links'

// Une page neuve à chaque jeu : les animations repartent de zéro.
definePageMeta({ key: (route) => route.path })

const route = useRoute()
const game = games.find((item) => item.slug === route.params.game)
if (!game) throw createError({ statusCode: 404, statusMessage: 'Page introuvable', fatal: true })

const others = games.filter((item) => item !== game)
useHead({ title: `${game.name} · Unified Champions Club` })
useShowcase({ isTeam: true })
</script>

<template>
  <div>
    <main class="team" :class="[game.tone, game.key]">
      <header class="t-hero">
        <nav class="nav" aria-label="Navigation">
          <SiteBrand to="/" />
          <NuxtLink class="chip" to="/" aria-label="Accueil"><img src="/img/lion.webp" alt=""></NuxtLink>
        </nav>
        <b class="t-word" aria-hidden="true">{{ game.word }}</b>
        <div class="keyart" :class="game.key" role="img" :aria-label="game.alt">
          <picture><source media="(max-width:860px)" :srcset="`/img/l-${game.key}-m-bg.webp`"><img class="ka-bg" :src="`/img/l-${game.key}-bg.webp`" alt="" loading="lazy"></picture>
          <i class="ka-edge" />
          <img class="ka-win" :src="`/img/g-${game.key}.webp`" alt="" loading="lazy">
          <p class="concept"><i />Concept · visuel à produire</p>
        </div>
        <div class="t-words">
          <span class="tag" aria-hidden="true">{{ game.handTag }}</span>
          <h1 class="big fit" tabindex="-1"><span v-for="line in game.title" :key="line">{{ line }}</span></h1>
          <p class="t-squads"><b>{{ teamCount(game) }}</b><a v-for="squad in game.squads" :key="squad.slug" :href="`#${squad.slug}`">UC {{ squad.name }}</a></p>
          <div class="t-btns">
            <a class="btn" :href="links.twitch" target="_blank" rel="noopener"><Ico name="play" />Suivre le match</a>
            <a class="btn btn--line" :href="links.discord" target="_blank" rel="noopener"><Ico name="user-plus" />Rejoindre l’équipe</a>
          </div>
        </div>
      </header>

      <section v-for="squad in game.squads" :id="squad.slug" :key="squad.slug" class="players">
        <div class="sq-head">
          <h2 class="big"><span class="thin">UC</span> {{ squad.name }}</h2>
          <p class="lvl"><b>{{ squad.rank }}</b><span>{{ squad.level }}</span></p>
          <p class="t-next"><b>vs. [Adversaire]</b><span>{{ squad.next }}</span></p>
        </div>
        <ul :class="`n${squad.players.length}`">
          <li v-for="player in squad.players" :key="player.role">
            <figure class="player">
              <img :src="`/img/${player.portrait}.webp`" alt="Photo d’illustration d’un joueur" loading="lazy">
              <figcaption><b>{{ player.nickname }}</b><span>{{ player.role }}</span></figcaption>
            </figure>
          </li>
        </ul>
      </section>

      <div class="others" role="navigation" aria-label="Autres jeux">
        <NuxtLink v-for="other in others" :key="other.slug" :to="`/teams/${other.slug}`">{{ other.name }}<Ico name="arrow-long-right" /></NuxtLink>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import { links } from '~/data/links'
import { news } from '~/data/news'
</script>

<template>
  <section id="news" class="section section--paper news">
    <div class="head"><h2 class="big"><span class="thin">Les</span> actus</h2><p class="thin">Candidatures, tournois, événements.</p></div>
    <p class="note">Concept : exemples d’actus (textes et dates à remplacer).</p>
    <div class="news__grid">
      <article class="news__lead">
        <span class="tag" aria-hidden="true">on recrute !</span>
        <p class="kind"><Ico name="user-plus" />Candidatures<em class="status">Ouvert</em></p>
        <h3 class="label"><span>Candidatures</span><span>ouvertes</span></h3>
        <p class="when"><Ico name="clock" />Jusqu’au 10 janvier</p>
        <p class="text">Joueurs, casters, graphistes, monteurs, développeurs : le club recrute pour la saison 2026-27. Aucun niveau minimum, juste l’envie de progresser en équipe.</p>
        <a class="btn" :href="links.discord" target="_blank" rel="noopener"><Ico name="arrow-up-right" />Candidater</a>
      </article>
      <ul class="news__list">
        <li v-for="item in news" :key="item.title">
          <a :href="links.discord" target="_blank" rel="noopener">
            <time><b class="label">{{ item.day }}</b><span>{{ item.month }}</span></time>
            <p><span class="kind"><Ico :name="item.icon" />{{ item.kind }}</span><b class="label">{{ item.title }}</b></p>
            <em class="status">{{ item.status }}</em><Ico name="arrow-up-right" class="go" />
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

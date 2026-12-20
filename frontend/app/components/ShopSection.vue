<script setup>
import { links } from '~/data/links'
import { products } from '~/data/products'
</script>

<template>
  <section id="shop" class="section section--paper">
    <div class="head"><h2 class="big"><span class="thin">La</span> boutique</h2><p class="thin">Porte les couleurs.</p></div>
    <p class="note">Concept : photos de studio avec mannequins pour montrer l’ambiance. Mannequins et vêtements sont d’illustration (seul le lion est celui du club) : un vrai shooting les remplacera.</p>
    <ul class="shop">
      <li v-for="product in products" :key="product.image" class="product">
        <div class="product__media">
          <img :src="`/img/ph-${product.image}.webp`" :alt="`Photo de studio : ${product.name}`" width="720" height="900">
          <img class="alt" :src="`/img/ph-${product.image}-d.webp`" alt="" aria-hidden="true" width="720" height="900">
          <span class="badge">Bientôt</span>
        </div>
        <div class="product__info"><h3 class="label">{{ product.name }}</h3><p class="meta">{{ product.note }}<span> · {{ product.sizes }}</span></p><p class="price">XX €</p></div>
      </li>
    </ul>
    <div class="open-shop">
      <p><b class="label">Ouverture de la boutique</b><span>[date à confirmer] · maillots, hoodies, goodies</span></p>
      <a class="btn" :href="links.discord" target="_blank" rel="noopener"><Ico name="bell" />Être prévenu sur Discord</a>
    </div>
  </section>
</template>

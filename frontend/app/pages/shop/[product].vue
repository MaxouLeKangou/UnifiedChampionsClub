<script setup lang="ts">
import { stegaClean } from '@sanity/client/stega'
import { productQuery } from '~/queries/shop'

definePageMeta({ middleware: 'shop' })

const route = useRoute()
const { data } = await useSanityQuery(productQuery, { slug: String(route.params.product) })
const { data: settings } = await useSiteSettings()

const product = data.value
if (!product) throw createError({ statusCode: 404, statusMessage: 'Produit introuvable', fatal: true })

// « data » est relu à chaque rendu pour que l'aperçu du Studio se mette à jour.
const current = computed(() => data.value ?? product)
const status = computed(() => productStatuses[stegaClean(current.value.status)])
const widths = [480, 720, 1080]
const sizes = '(min-width: 860px) 33vw, 50vw'

usePageSeo({
  title: () => current.value.name,
  image: () => current.value.modelPhoto,
})
</script>

<template>
  <div>
    <PageHeader :title="current.name">
      <p
        v-if="current.subtitle"
        class="thin"
      >
        {{ current.subtitle }}
      </p>
    </PageHeader>
    <main
      id="content"
      class="section section--paper"
      data-theme="light"
    >
      <div class="product-sheet">
        <div class="product-sheet__photos">
          <figure
            v-for="(photo, index) in [current.modelPhoto, current.detailPhoto]"
            :key="index"
            class="product__media"
          >
            <ResponsiveImage
              :image="photo"
              :widths="widths"
              :sizes="sizes"
              :alt="index === 0 ? undefined : `Détail : ${current.name}`"
              loading="eager"
            />
          </figure>
        </div>
        <div class="product-sheet__text">
          <span class="badge">{{ status }}</span>
          <p class="product-sheet__price">
            {{ formatPrice(current.price) }}
          </p>
          <ul
            v-if="current.sizes.length"
            class="product-sheet__sizes"
            aria-label="Tailles"
          >
            <li
              v-for="size in current.sizes"
              :key="size"
            >
              {{ size }}
            </li>
          </ul>
          <Button
            v-if="settings?.discordUrl"
            :href="settings.discordUrl"
            icon="bell"
            variant="dark"
          >
            Être prévenu sur Discord
          </Button>
          <Button
            href="/shop"
            icon="squares-2x2"
            variant="dark"
          >
            Toute la boutique
          </Button>
        </div>
      </div>
    </main>
  </div>
</template>

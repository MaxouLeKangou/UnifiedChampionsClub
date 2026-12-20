<script setup>
useHead({
  link: [
    { rel: 'preload', as: 'image', href: '/img/hero.webp', media: '(min-width:861px)' },
    { rel: 'preload', as: 'image', href: '/img/hero-m.webp', media: '(max-width:860px)' },
  ],
})
useShowcase()
</script>

<template>
  <div>
    <SiteMenu />
    <div class="intro" aria-hidden="true"><b class="i1">Prêts&nbsp;?</b><b class="i2">Game&nbsp;!</b></div>
    <HeroSection />
    <BandSection />
    <main>
      <NewsSection />
      <TeamsSection />
      <ShopSection />
      <GameDaySection />
      <ClubSection />
      <JoinSection />
    </main>
    <SiteFooter home />
  </div>
</template>

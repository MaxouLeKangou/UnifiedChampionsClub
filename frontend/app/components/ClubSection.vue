<script setup>
const stats = [
  { icon: 'academic-cap', value: '+0,25', label: 'point de bonus maximum par module' },
  { icon: 'calendar-days', value: '2021', label: 'l’année des débuts du club' },
  { icon: 'squares-2x2', value: '4', label: 'jeux, du tactique au karting' },
]
</script>

<template>
  <section id="club" class="section section--paper">
    <div class="words">
      <h2 class="big">Étudiants<span class="thin">d’abord.</span></h2>
      <p>Unified Champions Club est né au département MMI de Montbéliard. On s’y entraîne comme une équipe, et on y fabrique tout ce qui va avec : affiches, vidéos, streams, site web.</p>
      <p>L’association est présidée par Pascal Chatonnay, chef du département MMI. L’engagement au club peut aussi compter dans les études.</p>
      <dl class="stats">
        <div v-for="stat in stats" :key="stat.value" class="stat"><Ico :name="stat.icon" class="lead" /><dt class="big">{{ stat.value }}</dt><dd>{{ stat.label }}</dd></div>
      </dl>
    </div>
    <figure>
      <img src="/img/team.webp" alt="Photo d’illustration : une équipe qui célèbre autour d’un écran" loading="lazy">
      <figcaption class="tag">la famille</figcaption>
    </figure>
  </section>
</template>

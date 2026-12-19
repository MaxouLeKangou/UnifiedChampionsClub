<script setup lang="ts">
/** Date d'ouverture de la boutique et lien vers le Discord. */
defineProps<{
  openingDate?: string | null
  announcement?: string | null
  discordUrl?: string | null
}>()
</script>

<template>
  <Reveal class="open-shop">
    <p>
      <b class="label">Ouverture de la boutique</b>
      <span>
        {{ openingDate ? formatLongDate(openingDate) : '[date à confirmer]' }}<template v-if="announcement"> · {{ announcement }}</template>
      </span>
    </p>
    <Button
      v-if="discordUrl"
      :href="discordUrl"
      icon="bell"
    >
      Être prévenu sur Discord
    </Button>
  </Reveal>
</template>

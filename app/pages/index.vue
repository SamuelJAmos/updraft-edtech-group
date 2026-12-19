<script setup lang="ts">
import { site } from '~/data/site'

// The home page title is the site name alone, without the "| site name" suffix.
useHead({ titleTemplate: '%s' })
useSeoMeta({
  title: site.name,
  description: site.description,
})
</script>

<template>
  <div>
    <HomeHero />
    <HomeChallenge />
    <HomeWhoWeAre />
    <HomePartner />
    <HomeValue />
    <HomePortfolio />
    <HomeTeam />
    <HomeContact />
  </div>
</template>

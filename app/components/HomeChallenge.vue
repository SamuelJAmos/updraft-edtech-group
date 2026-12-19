<script setup lang="ts">
import { challenge } from '~/data/home'
</script>

<template>
  <BaseSection :id="challenge.id" :title="challenge.heading" tone="white">
    <ul class="grid gap-10 md:grid-cols-3 md:gap-8">
      <li
        v-for="point in challenge.points"
        :key="point.title"
        class="border-brand-sky border-t-2 pt-5"
      >
        <h3 class="type-card">{{ point.title }}</h3>
        <p class="type-body mt-2">{{ point.text }}</p>
      </li>
    </ul>
  </BaseSection>
</template>

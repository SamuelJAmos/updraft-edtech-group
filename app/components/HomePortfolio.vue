<script setup lang="ts">
import { portfolio } from '~/data/home'
</script>

<template>
  <BaseSection :id="portfolio.id" :title="portfolio.heading" tone="white">
    <!-- Cards wrap and stay centered, so one company looks right and eight still fit. -->
    <ul class="flex flex-wrap justify-center gap-6">
      <li
        v-for="company in portfolio.companies"
        :key="company.name"
        class="flex w-full max-w-sm flex-col rounded-lg border border-slate-200 bg-white p-6 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
      >
        <div class="flex h-24 items-center justify-center">
          <NuxtImg
            :src="company.logo"
            :alt="`${company.name} logo`"
            :width="company.logoWidth"
            :height="company.logoHeight"
            sizes="320px"
            format="webp"
            loading="lazy"
            class="max-h-full w-auto max-w-full object-contain"
          />
        </div>
        <h3 class="type-card mt-5">{{ company.name }}</h3>
        <a
          :href="company.overview"
          :aria-label="`${company.name}: ${portfolio.linkLabel}`"
          class="text-brand-royal hover:text-brand-navy mt-2 self-start rounded-sm font-semibold underline underline-offset-4"
        >
          {{ portfolio.linkLabel }}
        </a>
      </li>
    </ul>
  </BaseSection>
</template>

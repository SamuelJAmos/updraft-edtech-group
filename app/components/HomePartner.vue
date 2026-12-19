<script setup lang="ts">
import { partner } from '~/data/home'
</script>

<template>
  <BaseSection :id="partner.id" :title="partner.heading" tone="white">
    <ol class="grid gap-10 md:grid-cols-3 md:gap-8">
      <li v-for="(step, index) in partner.steps" :key="step.title">
        <span
          class="text-brand-royal block font-serif text-5xl leading-none font-semibold"
          aria-hidden="true"
        >
          {{ index + 1 }}
        </span>
        <h3 class="type-card mt-4">{{ step.title }}</h3>
        <p class="type-body mt-2">{{ step.text }}</p>
      </li>
    </ol>

    <div
      class="mt-16 grid gap-6 border-t border-slate-200 pt-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16"
    >
      <h3
        class="text-brand-navy font-serif text-2xl leading-tight font-semibold"
      >
        {{ partner.investHeading }}
      </h3>
      <div class="max-w-[65ch] space-y-6">
        <p
          v-for="paragraph in partner.investText"
          :key="paragraph"
          class="type-body"
        >
          {{ paragraph }}
        </p>
      </div>
    </div>
  </BaseSection>
</template>

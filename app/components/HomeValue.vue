<script setup lang="ts">
import { value } from '~/data/home'
</script>

<template>
  <BaseSection :id="value.id" tone="offwhite">
    <ul
      class="text-brand-royal type-small flex flex-wrap gap-x-5 gap-y-1 font-semibold"
      aria-label="Our cornerstone characteristics"
    >
      <li v-for="word in value.cornerstones" :key="word">{{ word }}</li>
    </ul>
    <h2 class="type-section mt-4 max-w-2xl">{{ value.heading }}</h2>
    <p class="type-body mt-8 max-w-[65ch]">{{ value.intro }}</p>

    <ul class="mt-12 grid gap-6 md:grid-cols-2">
      <li
        v-for="group in value.groups"
        :key="group.name"
        class="rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div class="flex items-center gap-3">
          <span
            class="bg-brand-mist text-brand-navy inline-flex size-10 shrink-0 items-center justify-center rounded-md"
          >
            <CapabilityIcon :name="group.icon" class="size-5" />
          </span>
          <h3 class="type-card">{{ group.name }}</h3>
        </div>
        <ul class="mt-5 space-y-3">
          <li
            v-for="item in group.items"
            :key="item"
            class="before:bg-brand-sky relative pl-5 leading-normal before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:rounded-full"
          >
            {{ item }}
          </li>
        </ul>
      </li>
    </ul>

    <p class="type-lead text-brand-navy mt-12 max-w-[65ch] font-medium">
      {{ value.closing }}
    </p>
  </BaseSection>
</template>

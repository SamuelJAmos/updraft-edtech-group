<script setup lang="ts">
import { whoWeAre } from '~/data/home'
</script>

<template>
  <BaseSection :id="whoWeAre.id" :title="whoWeAre.heading" tone="mist">
    <div class="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
      <div class="max-w-[65ch]">
        <p class="type-body">{{ whoWeAre.text }}</p>
        <p class="type-body text-brand-navy mt-6 font-semibold">
          {{ whoWeAre.backgrounds }}
        </p>
      </div>
      <dl class="grid gap-8 sm:grid-cols-3 lg:grid-cols-1">
        <div
          v-for="figure in whoWeAre.figures"
          :key="figure.label"
          class="border-brand-navy/25 flex flex-col-reverse border-t pt-4"
        >
          <dt class="type-body mt-1">{{ figure.label }}</dt>
          <dd
            class="text-brand-navy font-serif text-5xl leading-none font-semibold tracking-tight"
          >
            {{ figure.value }}
          </dd>
        </div>
      </dl>
    </div>
  </BaseSection>
</template>

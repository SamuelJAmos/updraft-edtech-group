<script setup lang="ts">
import { contact } from '~/data/home'
</script>

<template>
  <BaseSection :id="contact.id" :title="contact.heading" tone="white">
    <div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_40rem] lg:gap-16">
      <div>
        <p class="type-lead max-w-md">{{ contact.text }}</p>
        <BaseButton :to="contact.flyer.to" variant="secondary" class="mt-8">
          {{ contact.flyer.label }}
          <span
            class="bg-brand-mist text-brand-navy rounded-sm px-1.5 py-0.5 text-xs font-semibold"
          >
            PDF
          </span>
        </BaseButton>
      </div>
      <iframe
        :src="contact.formUrl"
        :title="contact.formTitle"
        loading="lazy"
        class="h-[1600px] w-full max-w-[640px] rounded-lg border border-slate-200"
      />
    </div>
  </BaseSection>
</template>

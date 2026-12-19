<script setup lang="ts">
import { hero } from '~/data/home'
</script>

<template>
  <section class="on-navy bg-brand-navy overflow-hidden">
    <BaseContainer>
      <div
        class="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_auto] lg:py-32"
      >
        <div class="max-w-2xl">
          <h1 class="type-hero">{{ hero.heading }}</h1>
          <p class="type-lead mt-6 max-w-xl">{{ hero.subhead }}</p>
          <div class="mt-10 flex flex-wrap gap-3">
            <BaseButton :to="hero.primaryAction.to" tone="dark">
              {{ hero.primaryAction.label }}
            </BaseButton>
            <BaseButton
              :to="hero.secondaryAction.to"
              variant="secondary"
              tone="dark"
            >
              {{ hero.secondaryAction.label }}
            </BaseButton>
          </div>
        </div>
        <UpdraftMark on-navy class="hidden h-72 w-auto lg:block xl:h-80" />
      </div>
    </BaseContainer>
  </section>
</template>

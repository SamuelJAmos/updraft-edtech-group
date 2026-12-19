<script setup lang="ts">
// Shown for any error, most often a page that does not exist (404).
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)

useHead({
  title: () => (isNotFound.value ? 'Page not found' : 'Something went wrong'),
})
</script>

<template>
  <NuxtLayout>
    <BaseSection tone="white">
      <div class="py-10 sm:py-16">
        <p
          class="text-brand-sky font-serif text-6xl leading-none font-semibold sm:text-7xl"
        >
          {{ error.statusCode }}
        </p>
        <h1 class="type-section mt-6">
          {{ isNotFound ? 'Page not found' : 'Something went wrong' }}
        </h1>
        <p class="type-body mt-3 max-w-xl">
          {{
            isNotFound
              ? 'Sorry, we couldn’t find the page you’re looking for.'
              : 'Sorry, this page could not be shown. Please try again.'
          }}
        </p>
        <BaseButton to="/" class="mt-8" @click="clearError()">
          Go to the home page
        </BaseButton>
      </div>
    </BaseSection>
  </NuxtLayout>
</template>

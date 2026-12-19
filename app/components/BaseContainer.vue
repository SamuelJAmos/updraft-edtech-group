<script setup lang="ts">
// Centers content and sets the page's side padding.
// `narrow` keeps text columns to a comfortable reading width.
defineProps<{ narrow?: boolean }>()
</script>

<template>
  <div
    class="mx-auto w-full px-5 sm:px-8"
    :class="narrow ? 'max-w-3xl' : 'max-w-6xl'"
  >
    <slot />
  </div>
</template>

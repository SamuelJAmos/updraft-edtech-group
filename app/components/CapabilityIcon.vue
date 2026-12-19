<script setup lang="ts">
import type { CapabilityIcon } from '~/data/home'

// Small line icons for the capability groups. Decorative: the group name
// next to each icon carries the meaning.
defineProps<{ name: CapabilityIcon }>()

const paths: Record<CapabilityIcon, string> = {
  // flag
  lead: 'M5 21V4h12l-2.5 4.5L17 13H5',
  // box
  build: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9',
  // globe
  market:
    'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.8 2.6 2.8 15.4 0 18M12 3c-2.8 2.6-2.8 15.4 0 18',
  // rising line
  fund: 'M4 20h16M5 15l4.5-4.5 3.5 3.5L19 8M14.5 8H19v4.5',
}
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>

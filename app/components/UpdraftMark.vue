<script setup lang="ts">
// The four rising bars from the Updraft logo, drawn from the logo file's own
// shapes. Decorative only: the real logo image carries the name.
defineProps<{ onNavy?: boolean }>()
</script>

<template>
  <svg viewBox="0 0 232 300" aria-hidden="true">
    <path
      class="bar bar-1 fill-brand-mist"
      d="M40,147.9c0-7,.1-14.1.3-21.1,0-.8,0-1.7,0-2.4l-18.1-18.1-18.1,18.1c0,7.8,0,15.6,0,23.4,0,17,0,34,0,50.9-.1,21.9,11,39.2,22,58,2.1-2.8,3.7-4.5,4.7-6.4,5.9-12.5,9.4-25.6,9.4-39.6,0-20.9-.3-41.8-.1-62.6Z"
    />
    <path
      class="bar bar-2 fill-brand-sky"
      d="M79.8,254c14.2-17.1,20.2-37.4,20.4-59.3.2-27,0-53.9,0-80.9,0-7,.1-14.1.2-21.1,0-1.4,0-2.7,0-4l-17.3-17.3-17.7,17.7c0,8.1.1,16.2.2,24.3.2,26.1.4,52.2.3,78.4,0,17.2-2.6,34.2-9.8,49.9-4.9,10.6-11.1,20.6-17,31.3,15.7-.9,30.1-6.1,40.7-19Z"
    />
    <path
      class="bar bar-3 fill-brand-royal"
      d="M139.7,265c1.3-1.6,2.5-3.2,3.7-4.9.6-.7,1.2-1.5,1.8-2.3,0,0-.1,0-.2,0,10.4-15.5,14.9-33.2,15-52.1,0-1,0-2.1,0-3.1.1-2.2.2-4.4.2-6.7.4-39.2.1-78.3.2-117.5,0-7.7,0-15.3,0-23l-18.3-18.3-17.6,17.6c0,8.1,0,16.2,0,24.3,0,38.6-.1,77.1.2,115.7.1,15.9-2,30.7-8.7,45.2-9.2,20-21,37.5-41.9,46.9-.9.4-1.5,1.7-2.8,3.3,18.2-.2,34.9-3,49.3-10.9,7-3,13.4-7.6,18.8-14.1Z"
    />
    <path
      class="bar bar-4"
      :class="onNavy ? 'fill-white' : 'fill-brand-navy'"
      d="M221.6,38.8c0-8.3,0-9.9,0-18.2l-17.2-17.2-17,17c0,8.5,0,10.2,0,18.7,0,55.2,0,110.3,0,165.5,0,21.7-6.8,41.3-19.8,58.9-10,13.6-22.9,23.6-37.7,31.5.2.6.5,1.1.7,1.7,8.3-2.4,17-4,25-7.3,42.4-17.4,64.5-50.4,65.7-95.2,1.4-51.8.8-103.6.5-155.4Z"
    />
  </svg>
</template>

<style scoped>
/* One page-load moment: the bars rise into place, shortest first. */
@media (prefers-reduced-motion: no-preference) {
  .bar {
    animation: rise 900ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }
  .bar-2 {
    animation-delay: 120ms;
  }
  .bar-3 {
    animation-delay: 240ms;
  }
  .bar-4 {
    animation-delay: 360ms;
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(48px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

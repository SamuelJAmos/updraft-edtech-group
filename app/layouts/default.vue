<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main"
      class="text-brand-royal sr-only rounded-md bg-white px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      Skip to content
    </a>
    <!-- The navbar and footer are added here in phase 3. -->
    <main id="main" class="flex-1">
      <slot />
    </main>
  </div>
</template>

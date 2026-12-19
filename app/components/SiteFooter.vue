<script setup lang="ts">
import { footerLinks } from '~/data/navigation'
import { site } from '~/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="on-navy bg-brand-navy py-14">
    <BaseContainer>
      <div
        class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between"
      >
        <NuxtLink
          to="/"
          :aria-label="`${site.name} home`"
          class="self-start rounded-sm"
        >
          <!-- brightness-0 invert shows the logo in one color, white, on navy. -->
          <img
            :src="site.logo"
            alt=""
            width="1000"
            height="300"
            loading="lazy"
            class="h-12 w-auto brightness-0 invert"
          />
        </NuxtLink>
        <nav aria-label="Footer">
          <ul class="flex flex-wrap gap-x-8 gap-y-3">
            <li v-for="link in footerLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="rounded-sm font-medium text-white underline-offset-4 hover:underline"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
      <p class="type-small mt-12 border-t border-white/20 pt-6">
        &copy; {{ year }} {{ site.legalName }}. All rights reserved.
      </p>
    </BaseContainer>
  </footer>
</template>

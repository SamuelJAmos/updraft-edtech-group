<script setup lang="ts">
import { team } from '~/data/home'
import { teamMembers } from '~/data/team'
</script>

<template>
  <BaseSection :id="team.id" :title="team.heading" tone="navy">
    <p class="type-body max-w-[65ch]">{{ team.text }}</p>
    <!-- Phones: a list of rows with a small photo beside the text.
         Wider screens: a grid of faces with the text underneath. -->
    <ul
      class="mt-10 divide-y divide-white/15 border-y border-white/15 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 sm:divide-y-0 sm:border-y-0 md:grid-cols-3 lg:grid-cols-4"
    >
      <li
        v-for="member in teamMembers"
        :key="member.slug"
        class="group relative flex items-center gap-5 py-5 sm:block sm:py-0"
      >
        <!-- The ring gives photos with very different backgrounds one shared
             edge; it turns sky blue when the member is hovered or focused. -->
        <NuxtImg
          :src="member.headshot"
          alt=""
          width="144"
          height="144"
          densities="x1 x2"
          format="webp"
          loading="lazy"
          class="group-hover:ring-brand-sky group-focus-within:ring-brand-sky size-20 shrink-0 rounded-full object-cover ring-2 ring-white/25 transition-shadow group-focus-within:ring-4 group-hover:ring-4 sm:size-36"
        />
        <div class="min-w-0 flex-1 sm:mt-5">
          <div class="flex items-center gap-1">
            <h3 class="type-card">
              <!-- The link's ::after covers the whole item, so all of it is clickable. -->
              <NuxtLink
                :to="`/${member.slug}`"
                class="rounded-sm underline-offset-4 group-hover:underline after:absolute after:inset-0"
              >
                {{ member.name }}
              </NuxtLink>
            </h3>
            <a
              :href="member.linkedinUrl"
              :aria-label="`${member.name} on LinkedIn`"
              class="text-brand-mist relative z-10 -my-2.5 inline-flex size-11 shrink-0 items-center justify-center rounded-md transition-colors hover:text-white"
            >
              <IconLinkedin class="size-5" />
            </a>
          </div>
          <p class="type-small mt-1 text-slate-300">{{ member.role }}</p>
        </div>
      </li>
    </ul>
  </BaseSection>
</template>

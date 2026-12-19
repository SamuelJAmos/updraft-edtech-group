<script setup lang="ts">
import { team } from '~/data/home'
import { teamMembers } from '~/data/team'
</script>

<template>
  <BaseSection :id="team.id" :title="team.heading" tone="mist">
    <p class="type-body max-w-[65ch]">{{ team.text }}</p>
    <ul class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <li
        v-for="member in teamMembers"
        :key="member.slug"
        class="hover:border-brand-royal focus-within:border-brand-royal relative flex gap-5 rounded-lg border border-transparent bg-white p-5 transition-colors sm:flex-col sm:gap-0 sm:p-6"
      >
        <!-- Phones: small photo beside the text. Wider screens: photo on top. -->
        <NuxtImg
          :src="member.headshot"
          alt=""
          width="144"
          height="144"
          densities="x1 x2"
          format="webp"
          loading="lazy"
          class="size-20 shrink-0 rounded-full object-cover sm:size-36"
        />
        <div class="flex min-w-0 flex-1 flex-col sm:mt-5">
          <h3 class="type-card">
            <!-- The link's ::after covers the card, so the whole card is clickable. -->
            <NuxtLink
              :to="`/${member.slug}`"
              class="rounded-sm after:absolute after:inset-0 after:rounded-lg"
            >
              {{ member.name }}
            </NuxtLink>
          </h3>
          <p class="type-small mt-1 mb-3">{{ member.role }}</p>
          <a
            :href="member.linkedinUrl"
            :aria-label="`${member.name} on LinkedIn`"
            class="hover:text-brand-royal relative z-10 -m-2.5 mt-auto inline-flex size-11 items-center justify-center self-start rounded-md text-slate-600 transition-colors"
          >
            <IconLinkedin class="size-5" />
          </a>
        </div>
      </li>
    </ul>
  </BaseSection>
</template>

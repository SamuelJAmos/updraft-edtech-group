<script setup lang="ts">
// One page per team member, at the same URLs as the old site (e.g. /Berj-Akian).
import { site } from '~/data/site'
import { teamMembers } from '~/data/team'

const route = useRoute()
const found = teamMembers.find((item) => item.slug === route.params.slug)

if (!found) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  })
}

const member = found

// The page title becomes "Name | Updraft EdTech Group".
useSeoMeta({
  title: member.name,
  description: `${member.name}, ${member.role}. Member of ${site.name}.`,
})

// Schema.org data: this page is about a person who belongs to the organization.
useSchemaOrg([
  definePerson({
    // An id of its own keeps this person separate from the organization's data.
    '@id': `${site.url}/${member.slug}#person`,
    name: member.name,
    jobTitle: member.role,
    image: member.headshot,
    url: `${site.url}/${member.slug}`,
    sameAs: [member.linkedinUrl],
    memberOf: { '@id': `${site.url}/#identity` },
  }),
])
</script>

<template>
  <article>
    <div class="border-b border-slate-200 bg-slate-50 py-10 sm:py-14">
      <BaseContainer narrow>
        <NuxtLink
          to="/#team"
          class="text-brand-royal hover:text-brand-navy inline-flex items-center gap-2 rounded-sm font-semibold"
        >
          <svg
            viewBox="0 0 20 20"
            class="size-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 4l-6 6 6 6" />
          </svg>
          Back to team
        </NuxtLink>

        <div class="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
          <NuxtImg
            :src="member.headshot"
            alt=""
            width="144"
            height="144"
            densities="x1 x2"
            format="webp"
            class="size-28 shrink-0 rounded-full object-cover sm:size-36"
          />
          <div>
            <h1 class="type-section">{{ member.name }}</h1>
            <p class="type-lead mt-2">{{ member.role }}</p>
            <a
              :href="member.linkedinUrl"
              :aria-label="`${member.name} on LinkedIn`"
              class="text-brand-royal hover:text-brand-navy mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold"
            >
              <IconLinkedin class="size-5" />
              LinkedIn
            </a>
          </div>
        </div>
      </BaseContainer>
    </div>

    <!-- Until members approve bios as page text, the bio is the original
         one-page document image, sized to fit the screen. -->
    <div class="bg-white py-10 sm:py-14">
      <BaseContainer narrow>
        <NuxtImg
          :src="member.bioImage"
          :alt="`Biography of ${member.name}, shown as an image of a one-page document.`"
          width="1700"
          height="2200"
          sizes="400px md:720px"
          format="webp"
          fetchpriority="high"
          :preload="{ fetchPriority: 'high' }"
          class="h-auto w-full rounded-lg border border-slate-200"
        />
      </BaseContainer>
    </div>
  </article>
</template>

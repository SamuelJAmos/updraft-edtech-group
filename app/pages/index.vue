<script setup lang="ts">
// Phase 2 style preview. Temporary: phase 3 replaces this page with the
// real home page sections. Sample text is existing site copy.
import { site } from '~/data/site'
import { teamMembers } from '~/data/team'

const colors = [
  {
    token: 'brand-navy',
    hex: '#22365A',
    swatch: 'bg-brand-navy',
    use: 'Headings, footer and hero backgrounds',
  },
  {
    token: 'brand-royal',
    hex: '#334EAA',
    swatch: 'bg-brand-royal',
    use: 'Links, buttons, active nav state',
  },
  {
    token: 'brand-sky',
    hex: '#7096D1',
    swatch: 'bg-brand-sky',
    use: 'Accents, icons, borders, large text only',
  },
  {
    token: 'brand-mist',
    hex: '#BAD6EB',
    swatch: 'bg-brand-mist',
    use: 'Section tints, card backgrounds, dividers',
  },
]

const sampleMembers = teamMembers.slice(0, 3)

const missionText =
  'The Updraft Edtech Group was formed with the mission of providing financial and intellectual capital to promising companies in the education and EdTech communities.'
</script>

<template>
  <div>
    <p class="type-small bg-brand-navy px-5 py-2 text-center text-white">
      Style preview for phase 2. This page is temporary; the home page sections
      replace it in phase 3.
    </p>

    <BaseSection tone="white">
      <img
        :src="site.logo"
        alt="Updraft EdTech Group logo"
        width="1000"
        height="300"
        class="h-16 w-auto"
      />
      <h1 class="type-hero mt-10 max-w-3xl">{{ site.name }}</h1>
      <p class="type-lead mt-6 max-w-2xl">{{ missionText }}</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <BaseButton to="/#buttons">Talk with us</BaseButton>
        <BaseButton to="/#type" variant="secondary">Meet the team</BaseButton>
      </div>
    </BaseSection>

    <BaseSection id="colors" title="Colors" tone="offwhite">
      <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="color in colors" :key="color.token">
          <div class="h-24 rounded-md" :class="color.swatch" />
          <p class="type-card mt-3">{{ color.token }}</p>
          <p class="type-small mt-1 text-slate-600">{{ color.hex }}</p>
          <p class="type-small mt-1">{{ color.use }}</p>
        </li>
      </ul>
      <p class="type-body mt-10 max-w-2xl">
        Body text is slate-700 on white. Section backgrounds alternate between
        white, off-white (this section), mist and navy.
      </p>
    </BaseSection>

    <BaseSection id="type" title="Type scale" tone="white">
      <dl class="space-y-10">
        <div>
          <dt class="type-small text-slate-600">
            Hero: Source Serif 4, 48 to 60 px
          </dt>
          <dd class="type-hero mt-2">{{ site.name }}</dd>
        </div>
        <div>
          <dt class="type-small text-slate-600">
            Section heading: Source Serif 4, 30 to 36 px
          </dt>
          <dd class="type-section mt-2">Our Team</dd>
        </div>
        <div>
          <dt class="type-small text-slate-600">
            Card title: Source Serif 4, 18 to 20 px, with Inter below
          </dt>
          <dd class="mt-3 grid gap-6 sm:grid-cols-3">
            <div
              v-for="member in sampleMembers"
              :key="member.slug"
              class="border-brand-mist border-l-2 pl-4"
            >
              <p class="type-card">{{ member.name }}</p>
              <p class="type-small mt-1">{{ member.role }}</p>
            </div>
          </dd>
        </div>
        <div>
          <dt class="type-small text-slate-600">Lead: Inter, 18 to 20 px</dt>
          <dd class="type-lead mt-2 max-w-2xl">{{ missionText }}</dd>
        </div>
        <div>
          <dt class="type-small text-slate-600">
            Body: Inter, 16 to 18 px, line height 1.6
          </dt>
          <dd class="type-body mt-2 max-w-2xl">
            {{ site.description }}
            <a href="#colors" class="text-brand-royal font-medium underline">
              A link looks like this.
            </a>
          </dd>
        </div>
      </dl>
    </BaseSection>

    <BaseSection id="buttons" title="Buttons on mist" tone="mist">
      <p class="type-body max-w-2xl">{{ site.description }}</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <BaseButton to="/#colors">Talk with us</BaseButton>
        <BaseButton to="/#type" variant="secondary">Meet the team</BaseButton>
        <BaseButton to="/flyer.pdf" variant="secondary">
          Flyer
          <span class="type-small font-normal">PDF</span>
        </BaseButton>
      </div>
    </BaseSection>

    <BaseSection title="Buttons on navy" tone="navy">
      <p class="type-body max-w-2xl">{{ site.description }}</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <BaseButton to="/#colors" tone="dark">Talk with us</BaseButton>
        <BaseButton to="/#type" variant="secondary" tone="dark">
          Meet the team
        </BaseButton>
      </div>
      <p class="type-small mt-10">{{ site.legalName }}</p>
    </BaseSection>
  </div>
</template>

<script setup lang="ts">
// A full-width page section with a background tone, an optional heading
// and consistent vertical spacing. `id` is the anchor used by the nav links.
const props = withDefaults(
  defineProps<{
    id?: string
    title?: string
    tone?: 'white' | 'offwhite' | 'mist' | 'navy'
    narrow?: boolean
  }>(),
  { id: undefined, title: undefined, tone: 'white' },
)

const tones = {
  white: 'bg-white',
  offwhite: 'bg-slate-50',
  mist: 'bg-brand-mist text-slate-800',
  navy: 'on-navy bg-brand-navy',
}

const headingId = computed(() =>
  props.id && props.title ? `${props.id}-heading` : undefined,
)
</script>

<template>
  <section
    :id="id"
    :aria-labelledby="headingId"
    class="py-16 sm:py-24"
    :class="tones[tone]"
  >
    <BaseContainer :narrow="narrow">
      <h2 v-if="title" :id="headingId" class="type-section max-w-2xl">
        {{ title }}
      </h2>
      <div :class="title ? 'mt-8 sm:mt-10' : undefined">
        <slot />
      </div>
    </BaseContainer>
  </section>
</template>

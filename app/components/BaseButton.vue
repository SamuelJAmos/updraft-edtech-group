<script setup lang="ts">
// One button style for the whole site. Renders a link when `to` is set
// (a page, an anchor such as /#contact-us, a PDF or an outside URL),
// otherwise a <button>.
import { NuxtLink } from '#components'

const props = withDefaults(
  defineProps<{
    to?: string
    variant?: 'primary' | 'secondary'
    /** Use 'dark' when the button sits on a navy background. */
    tone?: 'light' | 'dark'
  }>(),
  { to: undefined, variant: 'primary', tone: 'light' },
)

const styles = {
  light: {
    primary: 'bg-brand-royal hover:bg-brand-navy border-transparent text-white',
    secondary:
      'border-brand-royal text-brand-royal hover:bg-brand-royal bg-white hover:text-white',
  },
  dark: {
    primary: 'text-brand-navy hover:bg-brand-mist border-transparent bg-white',
    secondary: 'hover:text-brand-navy border-white text-white hover:bg-white',
  },
}

// Files in public/ (such as PDFs) are not app routes, so link to them directly.
const isFile = computed(() => /\.[a-z0-9]+$/i.test(props.to ?? ''))
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :external="to ? isFile || undefined : undefined"
    :type="to ? undefined : 'button'"
    class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 py-2.5 text-base font-semibold transition-colors"
    :class="styles[tone][variant]"
  >
    <slot />
  </component>
</template>

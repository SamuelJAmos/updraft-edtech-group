<script setup lang="ts">
import { navContact, navLinks } from '~/data/navigation'
import { site } from '~/data/site'

// The mobile menu is a native <dialog>: the browser keeps keyboard focus
// inside it while it is open and closes it on Esc.
const menu = useTemplateRef<HTMLDialogElement>('menu')
const isOpen = ref(false)

function openMenu() {
  menu.value?.showModal()
  isOpen.value = true
}

function closeMenu() {
  menu.value?.close()
}

const linkClass =
  'hover:text-brand-royal text-brand-navy rounded-sm font-semibold transition-colors'
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200 bg-white">
    <BaseContainer>
      <nav aria-label="Main" class="flex h-16 items-center justify-between">
        <NuxtLink
          to="/"
          :aria-label="`${site.name} home`"
          class="-m-1.5 rounded-sm p-1.5"
        >
          <img
            :src="site.logo"
            alt=""
            width="1000"
            height="300"
            class="h-9 w-auto sm:h-10"
          />
        </NuxtLink>

        <ul class="hidden items-center gap-8 md:flex">
          <li v-for="link in navLinks" :key="link.to">
            <NuxtLink :to="link.to" :class="linkClass">{{
              link.label
            }}</NuxtLink>
          </li>
          <li>
            <BaseButton :to="navContact.to">{{ navContact.label }}</BaseButton>
          </li>
        </ul>

        <button
          type="button"
          class="text-brand-navy -m-2.5 inline-flex size-11 items-center justify-center rounded-md md:hidden"
          aria-haspopup="dialog"
          :aria-expanded="isOpen"
          @click="openMenu"
        >
          <span class="sr-only">Open menu</span>
          <svg
            viewBox="0 0 24 24"
            class="size-6"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </nav>
    </BaseContainer>

    <dialog
      ref="menu"
      aria-label="Menu"
      class="backdrop:bg-brand-navy/50 m-0 w-full max-w-none bg-white p-0 md:hidden"
      @close="isOpen = false"
      @click.self="closeMenu"
    >
      <BaseContainer>
        <div class="flex h-16 items-center justify-between">
          <NuxtLink
            to="/"
            :aria-label="`${site.name} home`"
            class="-m-1.5 rounded-sm p-1.5"
            @click="closeMenu"
          >
            <img
              :src="site.logo"
              alt=""
              width="1000"
              height="300"
              class="h-9 w-auto"
            />
          </NuxtLink>
          <button
            type="button"
            class="text-brand-navy -m-2.5 inline-flex size-11 items-center justify-center rounded-md"
            @click="closeMenu"
          >
            <span class="sr-only">Close menu</span>
            <svg
              viewBox="0 0 24 24"
              class="size-6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ul class="space-y-1 pt-2 pb-6">
          <li v-for="link in navLinks" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="block py-3 text-lg"
              :class="linkClass"
              @click="closeMenu"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
          <li class="pt-3">
            <BaseButton :to="navContact.to" class="w-full" @click="closeMenu">
              {{ navContact.label }}
            </BaseButton>
          </li>
        </ul>
      </BaseContainer>
    </dialog>
  </header>
</template>

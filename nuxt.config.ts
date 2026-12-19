import tailwindcss from '@tailwindcss/vite'
import { teamMembers } from './app/data/team'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  // Fonts are downloaded at build time and served from this site.
  // The families are named once here and once in main.css (@theme).
  fonts: {
    families: [
      { name: 'Source Serif 4', provider: 'google', weights: ['400 700'] },
      { name: 'Inter', provider: 'google', weights: ['400 700'] },
    ],
  },
  // Every member page is generated as its own HTML file.
  nitro: {
    prerender: {
      routes: teamMembers.map((member) => `/${member.slug}`),
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Updraft EdTech Group',
    },
  },
})

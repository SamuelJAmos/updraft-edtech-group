import tailwindcss from '@tailwindcss/vite'
import { site } from './app/data/site'
import { teamMembers } from './app/data/team'

// Vercel sets VERCEL_ENV to "production", "preview" or "development".
const vercelEnv = import.meta.env.VERCEL_ENV
const isPreview = Boolean(vercelEnv && vercelEnv !== 'production')

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/image', '@nuxtjs/seo'],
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
  // Images in public/ are resized at build time (see the NuxtImg tags).
  // 'ipx' writes the resized files into the site itself, so the output is
  // the same on every host and uses no host-specific image service.
  image: {
    provider: 'ipx',
    quality: 80,
  },
  // Site identity for canonical URLs, the sitemap, robots.txt and Schema.org.
  site: {
    // Only the production deployment may be indexed by search engines.
    // Vercel previews (VERCEL_ENV=preview) get "noindex" and a closed robots.txt.
    indexable: isPreview ? false : undefined,
    url: site.url,
    name: site.name,
    description: site.description,
    defaultLocale: 'en',
  },
  schemaOrg: {
    identity: {
      type: 'Organization',
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: site.logo,
      description: site.description,
    },
  },
  seo: {
    // Member page URLs use capitals (/Berj-Akian), so keep them as written.
    canonicalLowercase: false,
  },
  // Parts of @nuxtjs/seo this static site does not need.
  ogImage: false,
  aiReady: false,
  skewProtection: false,
  // Every member page is generated as its own HTML file.
  nitro: {
    prerender: {
      routes: teamMembers.map((member) => `/${member.slug}`),
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
    },
  },
})

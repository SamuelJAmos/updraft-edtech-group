// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

// Nuxt's generated config covers Vue and TypeScript. Formatting is left to Prettier.
export default withNuxt(
  {
    ignores: ['public/'],
  },
  {
    rules: {
      // Match Prettier, which writes void elements as <img />.
      'vue/html-self-closing': ['warn', { html: { void: 'always' } }],
    },
  },
)

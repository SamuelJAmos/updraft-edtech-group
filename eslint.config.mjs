// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

// CI still runs Node 20, which lacks Object.groupBy (used by the Nuxt ESLint
// config). Remove this shim once .github/workflows uses Node 22 or newer.
Object.groupBy ??= (items, keyOf) => {
  /** @type {Record<PropertyKey, any[]>} */
  const groups = {}
  let index = 0
  for (const item of items) (groups[keyOf(item, index++)] ??= []).push(item)
  return groups
}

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

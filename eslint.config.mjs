// Minimal flat config so `npm run lint` runs on the fresh project.
// Vue and TypeScript rules come with the lint tooling added in phase 2.
export default [
  {
    ignores: ['.nuxt/', '.output/', '.vercel/', 'node_modules/', 'public/'],
  },
]

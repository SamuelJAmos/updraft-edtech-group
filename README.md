# Updraft Website

TO DO

Add site map and robots.txt

This is a static [Nuxt 4](https://nuxt.com/) site. It is being rebuilt on the `redesign` branch; see [docs/redesign-spec.md](docs/redesign-spec.md) for the plan and ground rules.

## Getting Started

Use Node.js 24 (see `engines` in `package.json`).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - generate the static site into `.output/public` (`nuxt generate`)
- `npm run preview` - preview the generated site locally
- `npm run lint` - run ESLint
- `npm run typecheck` - check TypeScript types
- `npm run format` - format files with Prettier

## Project layout

- `app/` - the Nuxt application (pages, components, layouts)
- `app/data/` - site content (team members, site text); edit text here, not in components
- `app/assets/css/main.css` - design tokens: brand colors, fonts and the type scale
- `public/` - files served as they are: images, `flyer.pdf`, `AdaptiveReader.pdf`
- `docs/` - the redesign spec and review documents

## Deploy on Vercel

Vercel deploys production from `main` and builds a preview for every other branch. `vercel.json` tells Vercel to build this project as a static Nuxt site.

- [Nuxt documentation](https://nuxt.com/docs)
- [Vercel GitHub Deployments](https://vercel.com/docs/deployments/git/vercel-for-github)

## Helpful Inspiration

- [Dev Environments](https://blog.pipeops.io/deployment-environments-everything-you-need-to-know-as-a-devops-engineer/) - Helpful context for DevOps. Low and slow!

Snapshot testing

## Next Steps (context for what I need to do!)

- [ ] Scolling - Fixed, BUT should I fix how the page scrolls when on /events -> /#SECTION? Get opinions... Does it matter, do we like the direction?

- [ ] Images - Look into bio images and resize them or reformat them... (look into image optimization)

- [ ] Design - Look into color scheme, look into overall website UX/UI design. (look into design)

- [ ] Font sizes - Should the font size get smaller as it goes down (Hero text is biggest text, team, services, and contact is all equal size?)

SAFARI WEB BROWSER BUG - LOGO IS NOT SHOWING UP WITH A POINTER after logo is clicked...

need to check into nextjs logs and how to use "useSearchParams" properly! REMOVE BUILD ERRORS/WARNINGS!

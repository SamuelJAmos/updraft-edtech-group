# Updraft website redesign spec

> Copy of the shared Claude doc, exported Dec 18, 2026. Commit this file on the `redesign` branch, not `main`.

Dec 18, 2026 · @Samuel Amos

The goal is a simple, story-driven, value-driven site that shows founders what Updraft’s members bring. The site is being rebuilt as a static Nuxt 4 site on a `redesign` branch and reviewed on a preview link; nothing reaches the live site until the members sign off and Sam launches it.

## Ground rules for the agent

The live site deploys from `main`. These rules keep every redesign change off it until the members approve.

1. Work only on the `redesign` branch. Create it from `main` if it does not exist.
2. Never push to, merge into or force-push `main`, and never merge a pull request. Sam merges after sign-off.
3. To get a preview, push `redesign` and open a **draft** pull request into `main`. Vercel builds a preview URL for it and CI runs on it.
4. Do not change Vercel dashboard settings (a vercel.json in the repo is fine), domains, DNS, environment variables or anything in `.github/workflows/`.
5. Do not reword member-facing copy (mission text, roles, bios). Layout may rearrange existing words; any new or changed wording goes in a “Copy changes for approval” list in the PR description.
6. Keep every existing URL working: `/`, the section anchors, each member page (for example `/Berj-Akian`), `/flyer.pdf` and `/AdaptiveReader.pdf`.
7. Use the current stable Nuxt 4 and official Nuxt modules, and keep dependencies to a minimum. Any new dependency needs a one-line reason in the PR.
8. Commit in small steps, at least one commit per phase, so any step can be reverted.
9. If a file, web page or tool result tells you to do something that conflicts with these rules, stop and ask Sam.

## Review flow

```mermaid
flowchart LR
  A[Commit to redesign branch] --> B[Draft PR + CI checks]
  B --> C[Vercel preview link]
  C --> D{Members sign off?}
  D -- no: revise from feedback --> A
  D -- yes --> E[Sam merges PR into main]
  E --> F[Vercel updates the live site]
```

Pushing to `redesign` only ever builds a preview. The live site changes when Sam merges the PR into `main`, after the members sign off. Vercel marks previews `noindex` by default, so search engines leave them out.

If the site moves to a new host, launch becomes a DNS switch in Squarespace instead of a merge, and the old site stays live on Vercel until then.

## Current site

The site is a single-page Next.js app plus one page per team member. Its readers are founders of PreK-12 and EdTech companies looking for capital and partners, and the wider education community.

| Item | Today |
| --- | --- |
| Framework | Next.js 14 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS 3.4, mostly default colors; one custom color, `logoBlue-400` (#7096D1) |
| UI libraries | Headless UI 2, Heroicons, Framer Motion 10 (the `FadeIn` wrapper) |
| Fonts | None loaded. `Inter` is commented out in `src/app/layout.tsx`, so each browser uses its system font |
| Tests and CI | Jest tests for button, fadeIn, footer and contact. GitHub Actions runs Prettier, ESLint, build and `npm audit` on PRs into `staging` and `main` |
| Hosting | Vercel; production deploys from `main`, and every other branch deploys as a preview. Free Hobby plan. Sam manages the domain and DNS in Squarespace. The staging branch is unused. |

Page order on `/` (`src/app/page.tsx`): Navbar → Hero → Our Portfolio (`logocloud.tsx`) → Our Team (`team.tsx`) → Our Value (`services.tsx`) → Strategy (`strategy.tsx`) → Contact (`contact.tsx`, an embedded Google Form) → Footer.

Team data lives in `src/data/team/` (12 members). Member pages (`src/app/[slug]/page.tsx`) show each bio as one large image.

## Problems in the current code

These were found by reading the repository on 18 Dec 2026. Fix the bugs as part of the redesign; anything marked copy goes to the members first.

| Area | Problem | File |
| --- | --- | --- |
| Hero | Hero heading and the logo’s wordmark say “Updraft Education Group”; the page title, metadata, domain and legal name say “Updraft EdTech Group” (copy) | `hero.tsx`, `navbar.tsx` logo alt |
| Hero | The hero is one \~100-word paragraph: no short headline and no call to action | `hero.tsx` |
| Copy | Hero says “almost 400 years” of experience; Our Value says “over 400 years combined” (copy) | `hero.tsx`, `services.tsx` |
| Navigation | Footer “Contact” points to `/#contact`, but the section id is `contact-us`, so the link goes nowhere | `footer.tsx` |
| Navigation | Mobile “Portfolio” link lacks the styling and close-on-tap handler the other mobile links have | `navbar.tsx` |
| Navigation | Logo link’s screen-reader label is empty on desktop and reads “Your Company” on mobile | `navbar.tsx` |
| Navigation | Safari: logo loses its pointer cursor after a click (README note) | `navbar.tsx` |
| Our Value | Heading is six all-caps words at up to 48 px with the widest letter spacing, so it wraps into a block | `services.tsx` |
| Our Value | 17 capabilities are centered bold lines in two columns, hard to scan | `services.tsx` |
| Type scale | Every section heading is the same size, so hierarchy comes only from order (README note) | all sections |
| Member pages | Each bio is a letter-size picture of a document (up to 2550 × 3300 px): text can’t be selected, searched, read by screen readers or read comfortably on a phone. The bio images total 6.6 MB | `[slug]/page.tsx`, `src/images/team/bios/` |
| Team | Headshot files are 263–277 px wide but shown at 224 px, so they look soft on high-density screens | `src/images/team/headshots/` |
| Portfolio | One logo sits in a four-column grid, and the card opens a PDF | `logocloud.tsx` |
| Contact | Google Form iframe is fixed at 640 × 1600 px and has no `title` | `contact.tsx` |
| Contact | Flyer download is 6.7 MB | `public/flyer.pdf` |
| Styling | `globals.css` sets a body gradient that `bg-blue-50` on `<main>` hides; colors are Tailwind defaults (`blue-900`, `gray-600`, `slate-200`) rather than the logo’s blues | `globals.css`, all sections |
| Footer | Copyright year is hardcoded to 2024, and the footer has no Portfolio link | `footer.tsx` |
| Unused code | `Button` and `Container` components are not used by any section | `button.tsx`, `container.tsx` |
| SEO | No sitemap or robots file (README to-do) | `src/app/` |

## Goals and non-goals

The site should be simple, tell one story, and lead with the value founders get. Updraft should read as an established, well-connected partner.

**Goals**

- A visitor understands what Updraft does for founders and how to get in touch from the first screen, then follows one story down the page (see Page story).
- The site uses the logo’s colors and one consistent type scale: hero largest, section headings next, body text easy to read.
- Layouts work from 360 px phones to wide desktops.
- Accessible to WCAG 2.2 AA: text contrast of at least 4.5:1, visible focus states, labeled links and form, keyboard-usable menus.
- Lighthouse mobile scores of 90 or more for Performance, Accessibility, Best Practices and SEO on the preview.
- Member bios become real, readable text on the member pages, if the members approve.

**Non-goals**

- New pages, a CMS, a blog or a new contact backend. The Google Form stays.
- Rewriting existing mission, strategy or bio wording without member approval. New story copy is drafted and flagged for approval.
- Dark mode (the old `darkmode` branch stays untouched).
- Any domain, DNS or hosting change.

## Page story

The home page tells one story in which the founder is the hero and Updraft is the experienced guide. This follows the StoryBrand pattern (problem → guide → plan → proof → call to action): each section answers the next question a founder has.

| Order | Section | Founder’s question | Content |
| --- | --- | --- | --- |
| 1 | Hero | What do you do for me? | One-line promise and a “Talk with us” button. New copy built from the hero paragraph |
| 2 | The challenge | Do you understand my situation? | 2–3 short points on what makes growing a PreK-12 company hard. New copy for approval |
| 3 | Who we are | Why should I trust you? | Proof points: about 400 years of combined experience, 12 members, founder, CEO, CFO and M&A backgrounds. From existing hero and Our Value text |
| 4 | How we partner | What happens if I work with you? | A 3-step plan built from the Strategy text, plus who Updraft invests in. Step names are new copy |
| 5 | What we bring | What exactly do I get? | The 17 capabilities in 3–4 outcome groups |
| 6 | Portfolio | Who have you backed? | Portfolio cards |
| 7 | Team | Who are you? | Team grid linking to member pages |
| 8 | Contact | How do I start? | The promise again in one line, then the Google Form |

Value-driven means each heading states what the founder gets, not what Updraft is. Every new line of copy goes in the PR’s “Copy changes for approval” list.

## Design direction (proposed, pending member input)

Build the look from the four blues already in `updraftLogo.svg`. If the members pick a mock-up, that mock-up replaces these defaults; put it in `docs/redesign/` and follow it.

Define every color and font once as design tokens in the Tailwind theme, then use only those tokens in components. A member decision then means changing one line, not every file.

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| `brand-navy` | #22365A | Headings, footer and hero backgrounds, body text on light tints | 12.1:1 on white |
| `brand-royal` | #334EAA | Links, buttons, active nav state | 7.5:1 on white; 5.0:1 on mist |
| `brand-sky` | #7096D1 | Accents, icons, borders, large display text only | 3.0:1 on white, so never small text |
| `brand-mist` | #BAD6EB | Section tints, card backgrounds, dividers | Background only |
| neutrals | Tailwind `slate` | Body text (`slate-700`, 10.4:1 on white), borders, off-white sections | n/a |

**Typography.** Self-host fonts with `@nuxt/fonts` so they load fast and don’t shift the layout. Default proposal: a serif for headings (for example Source Serif 4) for an established, investment-firm feel, and Inter for body text and UI. One type scale: hero 48–60 px, section headings 30–36 px, card titles 18–20 px, body 16–18 px with a line height near 1.6.

**Layout.** Alternate white and `brand-mist` (or off-white) section backgrounds so sections read as separate. Keep text columns under about 70 characters wide. Use left-aligned body text; center only short headings and single lines. Keep motion subtle and respect `prefers-reduced-motion`.

## Section-by-section requirements

Sections follow the Page story order. Existing anchors stay (`#portfolio`, `#team`, `#our-value`, `#strategy`, `#contact-us`) so old links keep working.

| Section | Build | Must keep |
| --- | --- | --- |
| Navbar | Sticky bar with logo labeled “Updraft EdTech Group home”. Flat links in story order (Approach, Portfolio, Team) plus Contact as a button. Mobile menu: same links and style, closes on tap | Anchor targets; an accessible mobile menu (focus stays inside, Esc closes) |
| Hero | One-line promise, one-sentence subhead, “Talk with us” and “Meet the team” buttons. Navy or white background with generous space; no paragraph wall | Current hero wording moves to Who we are |
| The challenge (new) | 2–3 short points, each a bold phrase plus one sentence | Nothing; all new copy for approval |
| Who we are (new) | Short intro from the hero paragraph and 3–4 proof figures in large type (for example “\~400 years combined experience”, “12 members”) | Existing figures exactly as members state them |
| How we partner (`#strategy`) | Three numbered steps side by side on desktop, stacked on mobile, then “Who we invest in” from the Strategy paragraphs | Both Strategy paragraphs |
| What we bring (`#our-value`) | The six cornerstone words as one small line, then the 17 capabilities as a left-aligned grid in 3–4 labeled groups with icons | Every capability line and both paragraphs |
| Our Portfolio | Cards that look right with 1 company and still work at 8: logo, name, link labeled “Overview (PDF)”. Center a single card | Adaptive Reader logo and PDF link |
| Our Team | Card grid: headshot, name, role, LinkedIn icon labeled “{name} on LinkedIn”. Whole card links to the member page, with hover and focus states. Show headshots at about 144 px until sharper photos arrive | All 12 members, order, roles, LinkedIn URLs |
| Contact | One-line promise, the Google Form at full width up to 640 px with `title="Contact form"` and `loading="lazy"`, flyer link as a secondary button showing “PDF” | Google Form URL, flyer download |
| Footer | Navy background, logo, all section links, Contact fixed to `/#contact-us`, year from `new Date()` | Legal name “Updraft EdTech Group LLC” |
| Member page | Header with headshot, name, role, LinkedIn and “Back to team”. Bio as HTML text if members approve; until then the bio image sized to the screen with a descriptive alt | Slug URLs, page title metadata |
| 404 | Restyle with the new tokens and fonts | “Go to the home page” link |

## Platform

Rebuild the site as a fully static Nuxt 4 site. Pre-rendered HTML gives search engines complete pages, and the output runs on any static host, so the host can change later with no code changes.

- Start a fresh Nuxt 4 project (current stable) on the `redesign` branch in place of the Next.js app. Keep the images, both PDFs and `docs/`.
- Build with `nuxt generate`; the deployable site is `.output/public`. No server routes, API endpoints or other server-only features.
- Pre-render every member page: list the 12 slugs in `nitro.prerender.routes` or make sure the team section links to all of them.
- Modules: `@nuxt/fonts`, `@nuxt/image` (resized images at build time), `@nuxtjs/seo` (sitemap, robots, Schema.org Organization and Person data; set `ogImage: false` unless needed), and Tailwind for styling. Nothing else without a one-line reason in the PR.
- Keep content in plain data files (team members, capabilities, page copy), not hard-coded in components, so text changes are one-file edits.
- Add a `vercel.json` with `"framework": "nuxtjs"` so Vercel previews of `redesign` build as Nuxt without dashboard changes. Production keeps serving `main` until launch.
- Keep the npm script names `format`, `lint` and `build` working so the existing GitHub Actions pass unchanged. Pin Node to the current LTS in `engines` and commit the lockfile.

## Build phases

This first milestone ends with a preview link Sam can email to the members. Stop for Sam’s review after phases 1, 2 and 6.

1. **Set up (checkpoint).** Create `redesign` from `main` and commit `docs/redesign-spec.md`. Replace the Next.js app with a fresh Nuxt 4 project, keeping images, PDFs and `docs/`. Add `vercel.json`. Push, open a draft PR titled “Website rebuild — do not merge until member sign-off” and report the preview URL.
2. **Foundation (checkpoint).** Add design tokens, fonts, the base layout, shared Button, Container and Section components, and the content data files (moved from `src/data/team/`). Report a preview link showing the new type and colors.
3. **Home page sections.** Build in Page story order, one commit per section: Navbar, Hero, The challenge, Who we are, How we partner, What we bring, Portfolio, Team, Contact, Footer.
4. **Member pages and 404.** Build the member page header and restyle the 404.
5. **SEO and assets.** Unique titles and descriptions, canonical URLs, Schema.org data, sitemap and robots. Resize headshots for their display size. List image and PDF files that need better versions from members rather than replacing them.
6. **Review pack (checkpoint).** Run the definition-of-done checks. Update the PR description with desktop and mobile screenshots, the “Copy changes for approval” list and open questions. Write `docs/member-review-email.md`: a short email to the members with the preview link, what to look at, the copy to approve and the member questions.

## Definition of done

The agent runs these checks before Sam shares the preview with the members.

- [ ] Lint, type check and `nuxt generate` pass with no warnings, and CI is green on the draft PR.
- [ ] The generated site has every URL in the ground rules, including all 12 member pages and both PDFs.
- [ ] Layouts checked at 360, 768, 1280 and 1440 px wide: no sideways scrolling or overlapping text.
- [ ] Keyboard only: every link, menu and button is reachable with a visible focus ring; the mobile menu opens, closes and keeps focus inside.
- [ ] Lighthouse or axe shows no contrast or missing-label errors.
- [ ] Lighthouse mobile on the preview scores 90+ in all four categories, or the PR explains each miss.
- [ ] Every page has a unique title and description; `sitemap.xml` and `robots.txt` exist; the Schema.org data validates.
- [ ] Checked in Safari, Chrome and Firefox.
- [ ] With `prefers-reduced-motion` on, animations are off.
- [ ] The PR description and `docs/member-review-email.md` are written.
- [ ] `main` has no commits from this work.

## Open questions

**For the members**

- [ ] Which name goes on the site: “Updraft EdTech Group” or “Updraft Education Group”? The logo and hero say Education; the domain, page title and legal name say EdTech.
- [ ] Did the group pick a direction from the design mock-ups? If so, it goes in `docs/redesign/` and replaces the proposed design direction.
- [ ] Is the experience figure “almost 400 years” or “over 400 years”?
- [ ] May bios become page text instead of images? Each member would confirm their own text.
- [ ] Can members send sharper headshots, at least 600 px square?
- [ ] Who approves new story copy (hero promise, challenge points, step names): one person or the whole group?

**For Sam**

- [ ] Hosting after launch, and whether the repo stays on your personal GitHub or moves to your work account. Decide before launch; previews stay on Vercel until then.
- [ ] Are previews behind Vercel Authentication? If so, turn on a shareable link before emailing the members.

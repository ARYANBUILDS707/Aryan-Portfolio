# CLAUDE.md — ARYAN.DEV

Permanent instructions for anyone (human or agent) working in this repository. Read this file first, then the doc relevant to your task.

## What this is

A frontend-only personal portfolio for **Aryan Singh, Full-Stack Developer**, styled as a premium, Minecraft-_inspired_ voxel world. It is aimed at recruiters and engineers. It must feel crafted and cinematic and still be fast, accessible and easy to scan.

## Source-of-truth documents

| Topic                                             | File                                             |
| ------------------------------------------------- | ------------------------------------------------ |
| Visual system, layouts, motion                    | [docs/DESIGN.md](docs/DESIGN.md)                 |
| Functional and non-functional requirements        | [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)     |
| Approved copy, links and facts                    | [docs/CONTENT.md](docs/CONTENT.md)               |
| Folder structure and architecture decisions       | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)     |
| Required artwork (filenames, sizes, transparency) | [docs/ASSETS.md](docs/ASSETS.md)                 |
| Milestones and acceptance criteria                | [docs/ROADMAP.md](docs/ROADMAP.md)               |
| Visual reference mockups (the visual truth)       | [docs/references/](docs/references/)             |
| Current status, for recovering context            | [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md) |

If these documents disagree, the order of precedence is: **reference mockups → CONTENT.md → DESIGN.md → REQUIREMENTS.md → everything else**. Raise the conflict instead of silently picking one.

## Stack (do not change without approval)

- Next.js (App Router), TypeScript in `strict` mode, Tailwind CSS v4
- `motion` (Motion for React, imported from `motion/react`) only where CSS is not enough
- `lucide-react` for UI icons; `react-icons` for brand and tech logos (Lucide has no brand icons)
- Playwright for end-to-end, accessibility and visual checks
- Deployed on Vercel as a statically generated site

**Out of scope:** authentication, a backend, API routes, a database, a CMS, analytics that need consent, contact forms, Three.js/WebGL (not initially), and any new runtime dependency without a written reason in `docs/ARCHITECTURE.md`.

## Non-negotiable rules

1. **No fabricated information.** Every name, date, title, metric, URL and technical claim must come from [docs/CONTENT.md](docs/CONTENT.md). If something is missing, mark it as missing in the doc and ask for it. Do not invent copy, numbers, testimonials, skills or links.
2. **No broken or placeholder links in production.** No `href="#"`, no `example.com`, no "coming soon" links. If a URL is not confirmed, the link is not rendered at all.
3. **Never render a full mockup as a background image.** Every heading, button, card, nav item and label is real, selectable, accessible HTML. Artwork is decorative layers only.
4. **Keep the visual identity.** Royal and ocean blues, cream pixel headings with a green dimensional shadow, lime action buttons, rounded viewport frame, floating voxel islands. Do not drift into generic SaaS styling, generic gradient cards, heavy glassmorphism or unrelated stock imagery.
5. **"Minecraft-inspired", never Minecraft.** Do not use Mojang/Microsoft logos, the Minecraft wordmark or font, game textures, skins, or ripped assets. All artwork must be original or properly licensed.
6. **Content and tokens are centralised.** Copy lives in `content/`, design tokens live in `styles/tokens.css`. Components never hard-code copy, URLs or raw hex values.
7. **Accessible by default:** semantic landmarks, one `h1` per page, visible focus, full keyboard support, `alt=""` for decorative art, WCAG 2.2 AA contrast, and `prefers-reduced-motion` respected everywhere.
8. **No secrets in the repo.** This site needs none. If one ever appears necessary, stop and ask.
9. **Ship small.** Follow [docs/ROADMAP.md](docs/ROADMAP.md) one milestone at a time. Do not build pages ahead of their milestone.
10. **One continuous page.** The portfolio is a single scrolling homepage (decision of 27 Nov 2026). Every primary section (Home, About & Tech Stack, Projects, Experience, Achievements, Contact) is built as a `PortfolioSection` block of `app/page.tsx`, in that order, linked as `/#<id>`, with its old route redirecting to the anchor. Do not add new top-level page routes for primary sections; only future detail pages (e.g. `/projects/[slug]`) may be separate routes. Never add empty placeholder sections to the page. All six are built (M7). See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) §2b.
11. **Five nav links, one Contact CTA.** The header nav is Home, About, Projects, Experience, Achievements. Contact has **no nav link** (Aryan's M7 decision): **Let's Build →** (`HeaderCta`) is its only header link, goes to `/#contact` and carries Contact's active state. Do not add a Contact nav link back. The `SiteFooter` (credit + motto, no links) is rendered once by `app/layout.tsx` after `<main>`.
12. **Entrances use the reveal system.** New content opts into the M8.1 scroll reveals with `data-reveal` (and `data-reveal-group` for staggers); never hand-roll entrance animations, never hide content without the `html[data-reveal="on"]` gate, and never animate environmental art, seams or the sticky header in an entrance. Timings come only from the `--reveal-*` tokens. See [docs/DESIGN.md](docs/DESIGN.md) §8a.
13. **Interactions use the shared layer.** Hover/press/focus feedback goes in the "Interactions" layer with the `--ix-*` tokens, moves inner elements with `translate`/`scale` (never `transform`, which the reveals own), puts hover under `@media (hover: hover) and (pointer: fine)`, and has a reduced-motion fallback without movement. Informational items never get link, tab-stop or pointer-cursor behaviour. See [docs/DESIGN.md](docs/DESIGN.md) §8b.
14. **Ambient effects stay on their artwork.** Environmental animation goes through `SceneAmbient` with coordinates measured on the painting (`components/scene/ambientScenes.ts`), opacity/transform keyframes and the `--ambient-*` tokens. Never move a whole painting or anything painted into a composite, never duplicate painted objects, keep layers aria-hidden and pointer-events none, and keep them removable (reduced motion, Pause motion). If an effect needs an isolated layer, request the asset instead (docs/ASSETS.md §2b).
15. **Seamless world between sections.** Sections are transparent over the one page sky; never give a section its own background or a rectangular band. Put a `SectionSeam` between every two `PortfolioSection`s, and give any decorative art that meets a boundary `.env-fade` with `--env-fade-top`/`--env-fade-bottom: var(--seam-fade)`, fading to transparency, never to a colour. Verify with a screenshot centred on the seam (`SHOT_TRANSITIONS`) and extend `tests/e2e/transition.spec.ts`. See [docs/DESIGN.md](docs/DESIGN.md) §6.

## Coding conventions

- Server Components by default. Add `"use client"` only for interactivity (mobile menu, Motion). Keep client components small and at the leaves.
- Name exports (no default exports) except where Next.js requires them (`page.tsx`, `layout.tsx` and so on).
- Components: `PascalCase.tsx`, one component per file, colocated with the section that owns it unless it is reused.
- Props are typed with explicit interfaces. No `any`, no non-null `!` without a comment that explains why.
- Images go through `next/image` with explicit `width`/`height` (or `fill` + `sizes`). Use `priority` only for the above-the-fold hero art.
- Pixel-art sprites (small, hard-edged) use the `.pixelated` utility (`image-rendering: pixelated`) and are exported at integer multiples. See [docs/ASSETS.md](docs/ASSETS.md).
- Prefer CSS (keyframes, transitions, `@starting-style`, scroll-driven animations with fallbacks) over Motion. Use Motion only for orchestrated or gesture-driven sequences and wrap it in reduced-motion handling.
- External links: `target="_blank"` with `rel="noopener noreferrer"` and an accessible label that says it opens a new tab.

## Commands

Run from the repository root, `aryan-portfolio/`:

```bash
npm run dev         # local dev server
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
npm run format      # Prettier write
npm run build       # production build
npm run test:e2e    # Playwright (Chromium desktop + mobile, axe)
npm run verify      # all of the above, in order
npm run screenshots # production build → docs/screenshots/latest/ (visual review)
```

Before saying a change is done, run `npm run verify` and report the actual results. Visual review screenshots always come from the production build (`npm run screenshots`), never `next dev`.

Next.js 16.4 differs from older versions. Check `node_modules/next/dist/docs/` before using an API (see `AGENTS.md`).

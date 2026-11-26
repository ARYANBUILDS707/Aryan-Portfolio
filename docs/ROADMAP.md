# Roadmap — ARYAN.DEV

Build one milestone at a time. A milestone is **done** only when its acceptance criteria pass and `lint`, `typecheck`, `build` and the relevant Playwright specs are green (TR-7).

| #   | Milestone                                         | Depends on                                    | Status                |
| --- | ------------------------------------------------- | --------------------------------------------- | --------------------- |
| M-1 | Project foundation and documentation              | —                                             | ✅ Done (26 Nov 2026) |
| M0  | Scaffold and tooling                              | M-1                                           | ✅ Done (26 Nov 2026) |
| M1  | Design tokens, fonts, layout shell                | M0, reference mockups                         |                       |
| M2  | Home                                              | M1, home art, resume PDF                      |                       |
| M3  | About                                             | M1, tech-stack list, about art                |                       |
| M4  | Projects                                          | M1, approved project content, 3 illustrations |                       |
| M5  | Experience and Achievements                       | M1, experience/trophy art                     |                       |
| M6  | Contact                                           | M1, portal art                                |                       |
| M7  | Motion polish                                     | M2–M6                                         |                       |
| M8  | QA: accessibility, performance, SEO, cross-device | M7                                            |                       |
| M9  | Launch on Vercel                                  | M8, domain                                    |                       |

## M0 — Scaffold and tooling ✅

Completed 26 Nov 2026:

- Repository root confirmed as `aryan-portfolio/`, with remote `ARYANBUILDS707/Aryan-Portfolio` (it was empty before the first commit).
- Next 16.4.6 scaffold: `app/` at the root, TypeScript strict (plus `noUncheckedIndexedAccess`), Tailwind 4.3.3 through the Turbopack loader, ESLint flat config.
- Dependencies moved into the app: motion, lucide-react, react-icons, prettier, @playwright/test, plus @axe-core/playwright. One lockfile.
- `next.config.ts`: experimental caching, prefetching and agent-feedback flags removed. Image formats and baseline security headers added.
- Scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `format`, `format:check`, `test:e2e`, `verify`.
- Playwright: Chromium desktop and Chromium mobile projects, tests run against the production build, axe scan. `tests/e2e/scaffold.spec.ts` only.
- `.gitignore` covers Playwright output. The boilerplate page has been replaced with a bare `h1` placeholder, and the starter SVGs removed.

**Left for the owner:** delete the redundant parent-folder `package.json`, `package-lock.json` and `node_modules` (ARCHITECTURE.md §3).

## M1 — Design tokens, fonts, layout shell

- `tokens.css` (`@theme`) with colours, fonts, radii, shadows and keyframes. A `.pixelated` utility and a reduced-motion base layer.
- `next/font` setup for the chosen pixel and body fonts.
- `SiteFrame`, `SiteHeader` (brand, nav, Let's Build), `MobileMenu`, `SiteFooter`, `SkipLink`, `PixelButton`, `PixelHeading`, `SocialLinks`, `BrandMark`, `SceneLayer`.
- `content/site.ts` with nav and social links.
- Empty route stubs for all six pages, each with only its `h1`, so navigation can be tested.
- **Accept:** TR-1, TR-2, TR-4 pass. The header matches the mockup at 390, 1024 and 1440 widths.

## M2 — Home

- Hero text column, CTAs and socials. Castle island, avatar, clouds and mountains as layers. Idle float animations with CSS.
- **Accept:** FR-HOME-1–3, LCP image prioritised, no CLS from art, visual check against the mockup.

## M3 — About

- Heading, intro and signature. Scattered inventory tiles on desktop, a grid on mobile, with semantic `<ul>`.
- **Accept:** FR-ABT-1–2, logical tab and reading order, no rigid single-row layout.

## M4 — Projects and details

- Three independent vertical cards. Detail routes are **deferred** (see M6b).
- **Accept:** FR-PRJ-1–3, TR-3 (no placeholder links), every claim traceable to CONTENT.md.

## M5 — Experience and Achievements

- Timeline entries. A single featured achievement.
- **Accept:** FR-EXP-1, FR-ACH-1. No fourth-place content anywhere.

## M6 — Contact

- Portal scene, heading, and three contact links. No form.
- **Accept:** FR-CON-1, `mailto:` correct, portal glow static under reduced motion.

## M6b — Project detail routes (deferred)

- `/projects/[slug]` with `generateStaticParams`, and 404 for unknown slugs. Starts only after M2–M6 are complete and the detail content is approved.
- **Accept:** FR-PRJ-3.

## M7 — Motion polish

- Page entrance staggers (CSS `@starting-style`, or Motion if orchestration is needed). Optional pointer parallax on Home (desktop only, Motion).
- **Accept:** TR-5. Motion code only in client leaves. JS budget (NFR-PERF-3) still met.

## M8 — QA

- axe on every route and viewport. Keyboard walkthrough. 200% zoom and 320px reflow. Lighthouse mobile on a preview deployment. Safari and iOS check. Metadata, OG, sitemap and robots. Security headers.
- **Accept:** every NFR is met or explicitly waived in writing.

## M9 — Launch

- Vercel project, production domain, `metadataBase`. Final content sign-off against CONTENT.md (no 📝 or ❓ items left on rendered content).
- **Accept:** the production URL passes the M8 checks.

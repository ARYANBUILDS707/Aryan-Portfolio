# Roadmap — ARYAN.DEV

Build one milestone at a time. A milestone is **done** only when its acceptance criteria pass and `lint`, `typecheck`, `build` and the relevant Playwright specs are green (TR-7).

| #   | Milestone                                                | Depends on                                    | Status                                  |
| --- | -------------------------------------------------------- | --------------------------------------------- | --------------------------------------- |
| M-1 | Project foundation and documentation                     | —                                             | ✅ Done (26 Nov 2026)                   |
| M0  | Scaffold and tooling                                     | M-1                                           | ✅ Done (26 Nov 2026)                   |
| M1  | Design tokens, fonts, layout shell                       | M0, reference mockups                         | ✅ Done (26 Nov 2026)                   |
| M2  | Home                                                     | M1, home art, resume PDF                      | ✅ Done (27 Nov 2026)                   |
| M3  | About                                                    | M1, tech-stack list, about art                | ✅ Done (27 Nov 2026)                   |
| M4  | Projects                                                 | M1, approved project content, 3 illustrations | ✅ Done (27 Nov 2026)                   |
| M5  | Experience                                               | M1, experience art                            | ✅ Done (28 Nov 2026)                   |
| M6  | Achievements                                             | M1, trophy art, certificate                   | ✅ Done (28 Nov 2026)                   |
| M7  | Contact, footer, final navigation                        | M1, Contact mockup                            | 🟡 Awaiting review                      |
| M8  | Motion polish (M8.1 entrances, M8.2 hover, M8.3 ambient) | M2–M7                                         | 🟡 M8.1–M8.2 done; M8.3 awaiting review |
| M9  | QA: accessibility, performance, SEO, cross-device        | M8                                            |                                         |
| M10 | Launch on Vercel                                         | M9, domain                                    |                                         |

## M0 — Scaffold and tooling ✅

Completed 26 Nov 2026:

- Repository root confirmed as `aryan-portfolio/`, with remote `ARYANBUILDS707/Aryan-Portfolio` (it was empty before the first commit).
- Next 16.4.6 scaffold: `app/` at the root, TypeScript strict (plus `noUncheckedIndexedAccess`), Tailwind 4.3.3 through the Turbopack loader, ESLint flat config.
- Dependencies moved into the app: motion, lucide-react, react-icons, prettier, @playwright/test, plus @axe-core/playwright. One lockfile.
- `next.config.ts`: experimental caching, prefetching and agent-feedback flags removed. Image formats and baseline security headers added.
- Scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `format`, `format:check`, `test:e2e`, `verify`.
- Playwright: Chromium desktop and Chromium mobile projects, tests run against the production build, axe scan. `tests/e2e/scaffold.spec.ts` only.
- `.gitignore` covers Playwright output. The boilerplate page has been replaced with a bare `h1` placeholder, and the starter SVGs removed.

The redundant parent-folder `package.json`, `package-lock.json` and `node_modules` were removed with the owner's approval on 27 Nov 2026 (ARCHITECTURE.md §3).

## M1 — Design tokens, fonts, layout shell ✅

Completed 26 Nov 2026, against `docs/references/home-desktop.png`:

- `styles/tokens.css`: the brief palette plus the reference-measured palette, and fluid frame and nav metrics.
- Fonts: Press Start 2P (display) and Lexend (UI), both OFL, through `next/font`.
- Components: `SiteFrame`, `SiteHeader`, `NavLinks`, `MobileMenu` (native dialog), `SkipLink`, `BrandMark`, `PixelButton`, `PixelHeading`, `PixelDivider`, `SocialLinks`, `PageStub`.
- `content/site.ts` holds the brand, nav, CTA and social links.
- Route stubs for all six pages, so no nav link 404s. Home shows the hero **text column only**, to validate the typography. The scene waits for artwork.
- Tests: `tests/e2e/layout.spec.ts` covers axe on all six routes, nav and `aria-current`, the CTA, the mobile menu (keyboard and Esc), the skip link, external-link safety and the placeholder-link check.
- Screenshots: `docs/screenshots/m1/`.

## M2 — Home

**Ready for artwork** (prep done 26 Nov 2026): asset folders exist, the ASSETS.md §2a spec is final, the CTA row is sized for both buttons, and `npm run screenshots` captures production-build review shots.

- ✅ **Desktop scene** (27 Nov 2026): `home-scene.png` (1672×941) integrated through `next/image` (`getImageProps`, `fill`, `sizes="100vw"`, eager, high fetch priority, `alt=""`, `aria-hidden`), only from `xl` up (not downloaded below).
- ✅ **Hero scaling** (27 Nov 2026): one reference unit `--u` (fit 1672×941) replaces the vw clamps, so the hero no longer freezes at 1672px on large monitors.
- ✅ **Responsive desktop composition** (27 Nov 2026): 16:9 and wider keep `cover`/right-centre; taller laptop windows width-fit the painting, bottom-anchored, with a seamless CSS sky strip, and the hero follows with a capped lag (DESIGN.md §6 Home). Regression tests at 2560×1440, 1920×1080, 1672×941, 1512×982, 1440×900, 1366×768, 1280×800, 1280×720 and 1280×1024; live-resize sweep clean; screenshots in `docs/screenshots/m2-responsive/`. No separate laptop artwork.
- ✅ **Mobile and tablet** (27 Nov 2026): `home-scene-mobile.png` (1007×1562) integrated under the hero on phones and tablet portrait (in flow, sky top tucked behind the hero, no crop or stretch); tablet landscape (1024px+) reuses the desktop scene, with exact-proportion CTAs. Each device downloads only its own artwork. Regression tests for phones, 768×1024, 820×1180, 1024×768 and 1180×820; screenshots in `docs/screenshots/m2-mobile-tablet/`. No dedicated tablet artwork.
- ⏸ **Deferred:** a 3840×2160 re-export of `home-scene.png` for sharper 1920px+ displays, and a 1290×2000 re-export of `home-scene-mobile.png` (track in M9).
- Optional ambient layers (clouds, small islands, petals, shimmer) use CSS keyframes and are disabled under reduced motion. Not started: animation is out of scope until approved.
- ✅ **View Resume** (27 Nov 2026): the PDF is published (approved), `resumeHref` is set in `content/site.ts`, and `tests/e2e/home.spec.ts` covers the new-tab link and the PDF response.
- ✅ Cleanup (27 Nov 2026): hero and stub copy moved to `content/home.ts` and `content/pages.ts`; remaining raw hex moved into tokens (`lib/theme.ts` for the meta theme colour).
- **Accept:** FR-HOME-1–3, no CLS from the art, LCP < 2.5s, text contrast over the art, and a production screenshot comparison against the reference at 1672×941.

## M3 — About 🟡 Implemented, awaiting review (27 Nov 2026)

- ✅ Approved copy in `content/about.ts` (eyebrow, mixed-case h1, three paragraphs, signature, ten featured technologies).
- ✅ Two-column intro (cabin card + text) matching `references/02-about.png`; stacks below lg.
- ✅ Tech Stack: TECH STACK rule with pixel ornaments; ten tiles on the supplied tile art with real logos and labels; staggered 5 + 5 rows from md up (11-column grid), a wrapping grid on phones; semantic `<ul>`.
- ✅ Reusable `LandscapeFooter` (shared landscape art) behind the content.
- ✅ `PixelHeading` gained `uppercase={false}` and a `title` size (Home unchanged).
- ✅ Tests: `tests/e2e/about.spec.ts` (copy, active nav, ten technologies, staggered/grid geometry, image loading and single tile request, no overflow, fit on desktops, axe at 768×1024) plus axe on `/about` in both projects; screenshots in `docs/screenshots/m3-about/`.
- **Accept:** FR-ABT-1–2, logical tab and reading order, no rigid single-row layout, and Aryan's visual approval.
- ✅ **Architecture revision — continuous scrolling page** (27 Nov 2026, Aryan's decision): Home and About are blocks of one root page (`/#home`, `/#about`) under one sticky header and one frame; active section tracked while scrolling; `/about` → 308 → `/#about`; smooth anchor scrolling with reduced-motion support. Tests in `tests/e2e/scroll.spec.ts` (+ updated home/about/layout specs); screenshots in `docs/screenshots/m3-scroll-layout/`. See ARCHITECTURE.md AD-1 and §2b.

## M4 — Projects and details ✅ Done (accepted and committed by Aryan, 27 Nov 2026)

- ✅ `#projects` section after About (`PortfolioSection` + `SectionSeam`); Projects nav → `/#projects`; `/projects` → 308 → `/#projects`; placeholder route removed.
- ✅ Heading group and three independent cards matching `references/03-projects.png`; one row from xl, two columns on tablets, one on phones.
- ✅ Verified public repositories on every card (DigiVault labelled as a team repository); View Project opens an accessible on-page details dialog with README-sourced content (`content/projects.ts`).
- ✅ Environment: About's landscape dissolves at its bottom; Projects has the shared landscape mirrored. **Sky fixed:** the page sky no longer stretches with the page (`--sky-span`), so Home and About stay pixel-identical to M3.
- ✅ Accepted (technically) by Aryan, 27 Nov 2026; the unused mockup `public/images/projects/image.png` removed. Details copy stays 📝 draft until final content approval.
- ✅ Tests: `tests/e2e/projects.spec.ts` (copy, artwork, GitHub links, dialog, layouts, navigation, redirect, axe), About→Projects seam in `transition.spec.ts`; screenshots in `docs/screenshots/m4-projects/`.
- ⏳ Open: Aryan's role per project and approval of the details copy (CONTENT.md row 3); PaySetu live demo stays excluded until its sign-in issue is verified fixed.
- The same section recipe applied to M5 (Experience), M6 (Achievements) and M7 (Contact; Let's Build now targets `/#contact`).
- **Accept:** FR-PRJ-1–4, TR-3 (no placeholder links), every claim traceable to CONTENT.md, and Aryan's visual approval.

## M5 — Experience ✅ Done (accepted by Aryan, 28 Nov 2026)

- ✅ `#experience` block after Projects (`PortfolioSection` + `SectionSeam`); Experience nav → `/#experience`; `/experience` → 308 → `/#experience`; placeholder route removed.
- ✅ **Decision (Aryan, 28 Nov 2026): only the Dhyana internship is shown**; the Social Media Head / THE BIG O / Tech Habba content is not on the site. One card, composition rebalanced (scene left, card right on desktop; card then scene on tablet portrait and phones).
- ✅ Original Dhyana logo on a neutral backing inside the grass tile; approved copy and five tags in `content/experience.ts`. Components: `ExperienceSection`, `InternshipCard`, `ExperienceScene`, `ExperienceTag`.
- ✅ Environment: Projects' landscape dissolves at its bottom; the lantern scene is masked into the shared sky; a `wide` landscape variant on desktop. The fixed `--sky-span` holds: Home, About and Projects are pixel-identical to the approved M4 screenshots (apart from the intended fade at the bottom of the Projects landscape).
- ✅ Tests: `tests/e2e/experience.spec.ts`, Projects→Experience seam in `transition.spec.ts`; screenshots in `docs/screenshots/m5-experience/`.
- ✅ **Refinement (28 Nov 2026):** View Certificate button (approved, unmodified PDF in `public/certificates/`, new tab, ≥44px) under the tags; the logo is now a transparent derivative set into the stone face with a soft local glow instead of a white box. Tests extended (certificate link, PDF status/type, new tab, logo asset, no backing box); screenshots in `docs/screenshots/m5-experience-refined/`.
- **Accept:** FR-EXP-1–3, FR-NAV-6, and Aryan's visual approval.

## M6 — Achievements ✅ Done (committed by Aryan, 28 Nov 2026)

- ✅ `#achievements` block after Experience (`PortfolioSection` + `SectionSeam`); Achievements nav → `/#achievements`; `/achievements` → 308 → `/#achievements`; placeholder route removed.
- ✅ **One achievement only**, exactly as the original certificate supports it: **1st Place, Web3 & Privacy Track, Build for Billions Hackathon, NITK Surathkal, 26–27 September 2026.** Never an "overall hackathon win". Typed content in `content/achievements.ts`.
- ✅ Card recreated from `references/05-achievements.png`: thin golden line with stepped corners, dark navy gradient fill, golden voxel trophy left (two-column from lg, stacked below), golden ribbon with crown and sparkles right, event, track, location badge, date and **View Certificate**. Components: `AchievementsSection`, `AchievementCard`, `AchievementTrophy`, `AwardRibbon` (+ decorative `PixelClouds`). New gold tokens in `styles/tokens.css`.
- ✅ Artwork: `trophy.png` is a full UI mockup, so it is never shown. A transparent trophy scene and a grass chunk were **derived from it** (`scripts/extract-trophy-art.mjs`, colour-to-alpha against the card fill); ribbon, crown, sparkles and clouds are original inline SVG; all text is real HTML.
- ✅ Certificate: the original `nitk-surathkal.png` (2500×1768, byte-identical, moved to `public/certificates/`) opens in a new tab; publication approved by Aryan's M6 instruction.
- ✅ Environment: Experience's bottom now dissolves into the new seam; Achievements reuses `LandscapeFooter` (meets the frame's rounded bottom). Fixed-span sky unchanged; earlier sections unchanged.
- ✅ Tests: `tests/e2e/achievements.spec.ts`, Experience→Achievements seam in `transition.spec.ts`; screenshots in `docs/screenshots/m6-achievements/`.
- **Accept:** FR-ACH-1–3, FR-NAV-6, and Aryan's visual approval.

## M7 — Contact, footer and final navigation 🟡 Implemented, awaiting review (28 Nov 2026)

- ✅ **Navigation:** the Contact nav link is removed everywhere (desktop, mobile menu, `content/site.ts`): five section links plus **Let's Build →**, which now goes to `/#contact` from every route and shows Contact's active state (`aria-current="page"`, pressed in, underlined label). In the mobile menu it sits right under the five links. Nav gaps redistributed to 52u (Contact mockup).
- ✅ `#contact` block after Achievements (`PortfolioSection` + `SectionSeam`); `/contact` → 308 → `/#contact`; the stub route, `content/pages.ts` and `PageStub` removed.
- ✅ Content in `content/contact.ts` (URLs from `site.social`): eyebrow, heading, supporting line, three card links (Email `mailto:`, GitHub, LinkedIn), **Send Me an Email** and **Back to Top**. Components: `ContactSection`, `ContactCard`, `ContactScene`, `ContactDivider`.
- ✅ **Artwork:** the supplied `contact-portal.png` is a full UI mockup (and the visual reference, as `docs/references/06-contact.png` was never added), so it is never shown. A transparent portal scene was **derived** from it (`scripts/extract-contact-portal.mjs`: crop, erase zones, binary sky matte), with no text or UI from the mockup; its crop edges dissolve with CSS masks.
- ✅ **Footer:** `SiteFooter` (`contentinfo`, after `<main>`, every route) with the credit and the motto, sitting in Contact's mirrored landscape, which reaches under it to the frame's rounded bottom. A soft shade pool keeps its text ≥ 4.5:1 (measured).
- ✅ Environment: Achievements' landscape now dissolves at its bottom into the new seam (its only change); the portal canopy fades in from the sky. Fixed-span sky unchanged; earlier sections unchanged.
- ✅ Tests: `tests/e2e/contact.spec.ts` (copy, links, safe new-tab links, actions, five-link nav, no Contact link, Let's Build from `/` and the 404 page, active state while scrolling, direct `/#contact`, `/contact` redirect, natural scroll from Achievements, Back to Top incl. reduced motion, keyboard order and focus ring, artwork, footer geometry and contrast, layouts at 1920–1024, 768 and phones, 320px email wrap, axe incl. the 404 page); Achievements→Contact seam in `transition.spec.ts`; nav, scroll and landscape specs updated for five links. Screenshots in `docs/screenshots/m7-contact/`.
- **Accept:** FR-NAV-1, FR-NAV-3, FR-NAV-6, FR-CON-1–2, FR-FTR-1, `mailto:` correct, and Aryan's visual approval. (The portal glow is static; any animation is M8.)

## M7b — Project detail routes (deferred)

- `/projects/[slug]` with `generateStaticParams`, and 404 for unknown slugs. M2–M7 are now built; this starts only if Aryan wants pages beyond the on-page details dialog and approves their content (CONTENT.md rows 3 and 6).
- **Accept:** FR-PRJ-3.

## M8 — Motion polish

### M8.1 — Scroll reveal and entrance animations ✅ Done (committed as f2db5f4)

- ✅ Reusable system: an inline `<head>` bootstrap (`lib/reveal.ts`) + one IntersectionObserver + CSS transitions/keyframes (`app/globals.css` "Reveal"), timings centralised in `styles/tokens.css`. No new dependency, no client component, Motion still unused. Details: DESIGN.md §8a, ARCHITECTURE.md AD-5.
- ✅ Home: a CSS load sequence (7 steps, 900ms) that never waits for hydration; the art and header are not animated.
- ✅ About (cabin left, text right, signature fade, tiles 55ms stagger), Projects (cards 150ms stagger on desktop, independent on phones), Experience (heading, card, tags), Achievements (trophy 0.96 → 1, details follow), Contact (cards 110ms stagger, actions, portal fade), footer fade.
- ✅ Accessibility: off entirely under reduced motion and without JS; focus reveals instantly; direct anchors, back/forward and active-section tracking unchanged; plays once.
- ✅ Tests: `tests/e2e/reveal.spec.ts` (bootstrap, tokens, no-JS, Home sequence and controls, card/tile stagger, phones without stagger, all sections end visible and in place, revealed layout = approved layout, CLS 0 and no horizontal overflow while revealing, plays once, direct anchor, nav + back/forward, keyboard focus, reduced motion). Layout and click tests in the section specs now measure the final layout (`tests/e2e/helpers.ts` `finalLayout`), which reveal.spec proves identical to the revealed one. Settled screenshots: `docs/screenshots/m8-1-reveal/` (47 of 49 views pixel-identical to M7; one 1px scroll offset, one image-resampling difference).
- **Accept:** TR-5, NFR-A11Y-5, NFR-PERF-3/6, and Aryan's review in a browser.

### M8.2 — Microinteractions and interactive UI refinement ✅ Done (committed with M8.1 as f2db5f4)

- ✅ Shared CSS interaction layer (`app/globals.css` "Interactions") with `--ix-*` tokens; movement on inner elements via `translate`/`scale`, so it never conflicts with the M8.1 reveal transforms. No dependency, no JS.
- ✅ Pixel buttons (lift, brighter fill, directional arrow nudge; press sinks and flattens the bevel), navigation underline (grows into the active link, hover preview), tech tiles (rise, highlight, logo emphasis; still informational), project cards (lift, border/shadow, contained 1.03 zoom), project dialog (220ms fade-and-settle in and out, native behaviour kept), experience tags (tint only), achievement card (golden line warms), contact cards (border, lift, icon nudge; focus border).
- ✅ Hover only with a fine hover pointer (no sticky hover on touch, which also removed a pre-existing sticky hover on the mobile menu's close button); keyboard focus gets colour feedback; reduced motion removes all movement but keeps colour feedback.
- ✅ Tests: `tests/e2e/interactions.spec.ts`. Screenshots: `docs/screenshots/m8-2-interactions/` (rest/hover/press/focus/dialog at 1440, 1512 and 390).
- **Accept:** FR-MOT-4–6, NFR-A11Y-2/5/7, and Aryan's review in a browser.

### M8.3 — Minecraft environmental animations 🟡 Implemented, awaiting review (29 Nov 2026)

- ✅ Ambient system: decorative layers (`components/scene`) from measured artwork-relative coordinates, CSS keyframes (opacity/transform), `--ambient-*` tokens, an inline bootstrap (`lib/ambient.ts`) that runs only on-screen layers, freezes them in hidden tabs, and never shows them without JS or under reduced motion.
- ✅ Effects: Home waterfall highlights and cherry petals; cabin windows and lanterns; KAVACH shield, DigiVault doorway and lanterns, PaySetu shopfront; Experience lantern glow and embers; trophy glint, sparkles and crown glow; the living portal (swirl, halo, lanterns, sparks). Fewer particles on phones.
- ✅ Pause motion / Resume motion control (header from sm, mobile menu), remembered; hidden under reduced motion.
- ✅ Omitted for lack of isolated layers (ASSETS.md §2b): drifting clouds, bobbing islands, sprite-animated water; atmospheric motes left out for restraint.
- ✅ Tests: `tests/e2e/ambient.spec.ts`; `settle()` now ignores infinite loops. Screenshots: `docs/screenshots/m8-3-environment/`.
- **Accept:** FR-MOT-7–9, NFR-A11Y-5, NFR-PERF-1/3, and Aryan's review in a browser.

## M9 — QA

- axe on every route and viewport. Keyboard walkthrough. 200% zoom and 320px reflow. Lighthouse mobile on a preview deployment. Safari and iOS check. Metadata, OG, sitemap and robots. Security headers (full CSP). Custom 404 page (FR-GLB-5; the default one renders inside the layout today). App icons and OG image (ASSETS.md).
- Deferred from M2: swap in a 3840×2160 re-export of `home-scene.png` (current 1672×941 is soft at 2560×1440) and a 1290×2000 re-export of `home-scene-mobile.png` (current 1007×1562) if they have been delivered. No code change needed.
- **Accept:** every NFR is met or explicitly waived in writing.

## M10 — Launch

- Vercel project, production domain, `metadataBase`. Final content sign-off against CONTENT.md (no 📝 or ❓ items left on rendered content).
- **Accept:** the production URL passes the M9 checks.

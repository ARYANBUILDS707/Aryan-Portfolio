# Architecture — ARYAN.DEV

## 1. Proposed folder structure

The repository root is `aryan-portfolio/` (git remote `https://github.com/ARYANBUILDS707/Aryan-Portfolio.git`). It follows the `create-next-app` scaffold, which keeps `app/` at the project root (no `src/`) and maps `@/*` to `./*`. Entries in the tree that don't exist yet are created in their roadmap milestone.

```text
.
├── CLAUDE.md                     # permanent project rules
├── README.md
├── docs/
│   ├── ARCHITECTURE.md  ASSETS.md  CONTENT.md  DESIGN.md  REQUIREMENTS.md  ROADMAP.md
│   └── references/               # approved mockups (visual source of truth, not shipped)
├── public/
│   ├── images/
│   │   ├── shared/               # clouds, mountains, grass blocks reused across scenes
│   │   ├── home/  about/  projects/  experience/  achievements/  contact/
│   │   └── og/                   # static OG fallbacks (if not generated)
│   └── resume/aryan-singh-resume.pdf
├── app/                      # routes only, thin
│   ├── layout.tsx            # <html>, fonts, SiteFrame, sticky header, <main>, SiteFooter
│   ├── page.tsx              # THE continuous portfolio: Home … Contact as PortfolioSection blocks
│   │                         # /about, /projects, /experience, /achievements, /contact → 308 → /#… (next.config.ts)
│   ├── projects/[slug]/page.tsx  # DEFERRED (M7b), only if detail content outgrows the dialog
│   ├── not-found.tsx         # M9 (the default 404 renders inside the root layout today)
│   ├── icon.png  apple-icon.png  opengraph-image.png  # M9
│   ├── sitemap.ts  robots.ts # M9, once the domain is known
│   └── globals.css           # imports tokens.css + base layers
├── components/
│   ├── layout/               # SiteFrame, SiteHeader (sticky), HeaderCta, MobileMenu, SkipLink, NavLinks,
│   │                         # PortfolioSection, SectionSeam, ActiveSectionProvider, SectionNavigation,
│   │                         # HeaderScrollState, SiteFooter
│   ├── ui/                   # PixelButton, PixelHeading, PixelDivider, SocialLinks, BrandMark, LandscapeFooter
│   ├── scene/                # SceneAmbient + ambientScenes (M8.3 decorative ambient layers)
│   └── sections/             # section compositions (one folder per section)
│       ├── home/  about/  projects/  experience/  achievements/  contact/
├── content/                  # typed, centralised content (mirrors docs/CONTENT.md)
│   ├── site.ts               # name, role, tagline, five nav links, Let's Build CTA, social, resumeHref, footer
│   ├── home.ts               # Home hero copy (eyebrow, CTA labels and targets)
│   ├── about.ts  projects.ts  experience.ts  achievements.ts  contact.ts
│   └── types.ts
├── lib/
│   ├── fonts.ts              # next/font definitions
│   ├── scene.ts              # media queries choosing the Home artwork
│   ├── sections.ts           # sectionIdOf(): "/#about" → "about"
│   ├── reveal.ts             # scroll-reveal bootstrap (inline <head> script) + reveal props (M8.1)
│   ├── ambient.ts            # ambient bootstrap (inline <head> script) + Pause motion state (M8.3)
│   ├── metadata.ts           # buildMetadata() helper
│   ├── theme.ts              # THEME_COLOR for <meta theme-color> (mirrors --color-gutter)
│   └── cn.ts                 # className join helper (no extra dependency)
├── styles/
│   └── tokens.css            # Tailwind v4 @theme: colours, fonts, radii, shadows, keyframes
├── scripts/                  # capture-screenshots.mjs, extract-trophy-art.mjs, extract-contact-portal.mjs
├── tests/
│   └── e2e/                  # one spec per section + layout, scroll, transition, scaffold (axe in each)
├── playwright.config.ts      # Chromium desktop (1440×900) + Chromium mobile (Pixel 7), axe
├── .prettierignore
├── next.config.ts
├── eslint.config.mjs
├── tsconfig.json
└── package.json
```

**Why this shape.** `app/` holds routing only, so pages stay short and readable. `sections/` are the page compositions. `ui/` and `scene/` are the reusable building blocks. `content/` is the single typed copy source, and `styles/tokens.css` is the single token source. New pages, or more projects, are added through content and composition without restructuring.

## 2. Architecture decisions

| #     | Decision                                                                                                                                                                                                                                                                                                                       | Rationale                                                                                                                                                                                                                                                                                |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AD-1  | **One continuous scrolling page** (revised 27 Nov 2026, replacing "one route per page"). Every primary section (Home, About & Tech Stack, Projects, Experience, Achievements, Contact) is a block of `app/page.tsx`, in that order, linked as `/#<id>`.                                                                        | Aryan's decision: scrolling down from Home should reveal About and the rest. Sections stay separate components, so nothing is duplicated. All six sections are on the page since M7; separate routes remain only for future detail pages (`/projects/[slug]`) and the 404 page. See §2b. |
| AD-2  | **Fully static (SSG).** No API routes, server actions or runtime environment variables.                                                                                                                                                                                                                                        | Frontend-only scope. It is the fastest and cheapest option on Vercel and has nothing to secure.                                                                                                                                                                                          |
| AD-3  | **Content as typed TS modules** in `content/` (`as const satisfies Type`).                                                                                                                                                                                                                                                     | Type-checked, no CMS dependency. Optional fields (for example `liveUrl?`) make "render only if confirmed" enforceable in code.                                                                                                                                                           |
| AD-4  | **Tokens in Tailwind v4 `@theme` (CSS)** as the single source.                                                                                                                                                                                                                                                                 | Tokens become utilities (`bg-primary`, `text-cream`) and CSS variables with no duplication in JS.                                                                                                                                                                                        |
| AD-5  | **CSS-first animation; Motion only for orchestration or pointer parallax**, imported from `motion/react` via `LazyMotion` + `m`. M8.1 entrances need no Motion: an inline `<head>` bootstrap (`lib/reveal.ts`) + one IntersectionObserver + CSS (DESIGN.md §8a). `motion` stays installed but unused (zero JS shipped for it). | Keeps JS small. CSS loops are cheap and simple to disable under reduced motion.                                                                                                                                                                                                          |
| AD-6  | **Lucide for UI icons, react-icons for brand/tech logos** (`react-icons/si`, `react-icons/fa6`). Import per icon.                                                                                                                                                                                                              | Lucide v1 ships no brand icons. Per-icon imports keep tree-shaking effective.                                                                                                                                                                                                            |
| AD-7  | **One cohesive full-scene illustration per page, plus optional transparent ambient layers** (clouds, small islands, petals, shimmer). Approved for M2, see ASSETS.md §2a.                                                                                                                                                      | A single painting keeps lighting and composition faithful to the reference. Separate layers stay small and are only used for motion, which can be switched off under reduced motion. Text is never baked in and no mockup is ever used as a background.                                  |
| AD-8  | **Press Start 2P (display) and Lexend (UI) via `next/font/google`** (both SIL OFL), chosen by side-by-side comparison with the reference (DESIGN.md §3).                                                                                                                                                                       | Self-hosted, no layout shift, licensed. Avoids trademarked Minecraft fonts.                                                                                                                                                                                                              |
| AD-9  | **No Three.js / WebGL initially.**                                                                                                                                                                                                                                                                                             | Not needed for the look. Large bundle and accessibility cost. Reconsider only after launch.                                                                                                                                                                                              |
| AD-10 | **Playwright + `@axe-core/playwright`** (dev only) as the test stack. No unit-test runner yet.                                                                                                                                                                                                                                 | The site is mostly presentational. E2E, a11y and visual checks give the most confidence. Add Vitest only if logic grows.                                                                                                                                                                 |
| AD-11 | **`cn()` helper hand-written** instead of adding `clsx`/`tailwind-merge`.                                                                                                                                                                                                                                                      | Avoids dependencies for a trivial need. Revisit if variant logic becomes complex.                                                                                                                                                                                                        |
| AD-12 | **Pixel-cut shapes with `clip-path` on an inner span; the focusable `<a>`/`<button>` stays unclipped.**                                                                                                                                                                                                                        | `clip-path` clips outlines, so this keeps a visible focus ring without extra JS or images.                                                                                                                                                                                               |
| AD-13 | **Mobile menu = native modal `<dialog>`**.                                                                                                                                                                                                                                                                                     | Focus containment, Esc, inert background and top layer for free. Fewer bugs than a hand-rolled focus trap.                                                                                                                                                                               |
| AD-14 | **Dimensional pixel type with em-based `text-shadow` stacks.**                                                                                                                                                                                                                                                                 | Scales with font size, keeps text selectable and accessible, and needs no images or SVG text.                                                                                                                                                                                            |

## 2b. Continuous page: how it is built (M3 revision, 27 Nov 2026)

- **Composition.** `app/page.tsx` renders `PortfolioSection` blocks in order (`#home`, `#about`, `#projects`, `#experience`, `#achievements`, `#contact`). A block is a positioned, transparent container with `data-section` (for tracking), `tabIndex={-1}` (focus target) and `scroll-margin-top: var(--header-h)`. The landmark `<section>`s and headings live in each block's own components. **No empty placeholder blocks**: a section joins the page only when it is built. A `SectionSeam` (open sky, `--seam-gap`) separates consecutive blocks, and each block's decorative art dissolves into the shared sky with `.env-fade` (DESIGN.md §6, environmental blending).
- **One frame, one header.** `SiteFrame` wraps the whole document (one rounded frame, top to bottom). `SiteHeader` is `position: sticky; top: 0` inside it (the frame's `overflow: clip` does not create a scroll container, so sticky works). Its height is the `--header-h` token, computed exactly from its padding and tallest control, so CSS can size sections and offset anchors with no layout shift. `HeaderScrollState` sets `data-scrolled` on `<html>` after scrolling; the header then shows a solid sky panel.
- **Home stays viewport-relative.** `#home` is exactly the first viewport below the header (`100svh − gutter − border − header`). The desktop scene box is one window tall (`100svh`), positioned from the Home block, never from the document; the portrait scene is in flow at the block's bottom.
- **Navigation.** Section links are `/#home`, `/#about`; the logo goes to `/#home`, Explore My World to `/#about`. On the root page `SectionNavigation` handles plain clicks on such links (capture phase, so Next's `<Link>` stands down): native `history.pushState` (Next's router stays in sync; back/forward restore the scroll position), `scrollIntoView()` (honours `scroll-margin-top`; smooth via CSS `scroll-behavior`, instant under `prefers-reduced-motion`), and focus moves to the section. Next's own same-page hash scroll was not used because it skips targets that are already partly visible. From other routes, section links are normal Next navigations to `/` with a hash.
- **Active section.** `ActiveSectionProvider` runs one `IntersectionObserver` with a 1px line at 40% of the viewport (`rootMargin: -40% 0px -60% 0px`); the block crossing it is active. `NavLinks` marks section links active only on `/`, route links only on their route.
- **Routes.** `/about` → `/#about`, `/projects` → `/#projects`, `/experience` → `/#experience` (M5), `/achievements` → `/#achievements` (M6) and `/contact` → `/#contact` (M7) redirect permanently (308) in `next.config.ts`, so old links and bookmarks land on the section. The `/contact` stub page, `content/pages.ts` and `PageStub` were removed in M7: no primary section has a route of its own any more.
- **Header and Contact (M7).** The nav lists the five sections Home … Achievements. Contact has no nav link (Aryan's decision): **Let's Build** (`HeaderCta`, a small client leaf used in the header and the mobile menu) links to `/#contact` and is Contact's location indicator. It reads `ActiveSectionProvider` and, while `#contact` is active on `/`, sets `aria-current="page"` through `PixelButton`'s `current` prop (drawn pressed in, label underlined); no nav link is current then. Its clicks go through `SectionNavigation` like every section link (smooth, instant under reduced motion; focus moves to the section); from other routes it is a normal Next navigation to `/#contact`. Back to Top is a plain `/#home` section link handled the same way.
- **Footer (M7).** `SiteFooter` is rendered by `app/layout.tsx` after `<main>`, so it is the page's `contentinfo` landmark on every route. On `/` it sits in Contact's landscape: Contact's `LandscapeFooter` (`underFooter`) reaches down by `--footer-h` under it to the frame's rounded bottom, and on desktop Contact's min-height is the viewport minus the header, the footer and the frame's bottom edge, so `/#contact` shows the whole closing composition and the frame closes beneath the footer.
- **Project details (M4).** "View Project" opens a native modal `<dialog>` inside the card (`ProjectDetails`, a small client component) instead of a `/projects/[slug]` route: the reader stays on the continuous page, and the browser provides focus containment, Esc and an inert background; focus returns to the trigger. Dialog content is server-rendered (in the HTML, hidden until opened) and its artwork loads lazily. Detail routes remain an option (M7b) only if content outgrows a dialog.
- **Content.** `content/projects.ts` (typed by `ProjectsSectionContent`) holds every project string, URL and detail; components hold none. Artwork is mapped by slug in `components/sections/projects/projectArt.ts`. `content/contact.ts` takes its three URLs from `site.social`, so every contact link on the site comes from one list.
- **Headings.** One `h1` for the page (the Home name). Each later section's title is an `h2`; sub-sections use `h3`.
- **No libraries** were added: IntersectionObserver, the History API and CSS do it all. No scroll snapping, no hidden overflow.
- **Ambient environment (M8.3).** `components/scene/SceneAmbient.tsx` (server component) renders one decorative layer per painting from `components/scene/ambientScenes.ts` (artwork-relative coordinates). `lib/ambient.ts` adds a second inline `<head>` bootstrap: `data-ambient="on"` unless reduced motion, `data-motion="paused"` from localStorage, one IntersectionObserver toggling `data-ambient-active` per layer (off-screen layers paused), `data-tab-hidden` on visibility change, and a MutationObserver for client navigations. `MotionToggle` is the only client part (a `useSyncExternalStore` leaf). CSS in `app/globals.css` ("Ambient") with `--ambient-*` tokens. Test helper `settle()` ignores infinite animations.
- **Microinteractions (M8.2).** Pure CSS in `app/globals.css` ("Interactions") with `--ix-*` tokens; no JS, no client component. Two independent motion layers: reveals animate `transform` on wrappers; interactions animate `translate` / `scale` on inner elements (`.pixel-box`, `.project-card`, `.project-card__art`, `.tech-tile__body`, `.contact-card`), so they never overwrite each other. Hover rules sit under `@media (hover: hover) and (pointer: fine)`. The project dialog animates with `@starting-style` and `transition-behavior: allow-discrete` on `display`/`overlay`, so the native `<dialog>` keeps all of its behaviour. `NavLinks` renders its indicator with the `.nav-indicator` class and `data-active`.
- **Scroll reveals (M8.1).** `app/layout.tsx` inlines `REVEAL_SCRIPT` (from `lib/reveal.ts`) as the first thing in `<head>`; `<html>` has `suppressHydrationWarning` for the `data-reveal` attribute it sets. The script only reads and writes `data-*` attributes React never renders (`data-revealed`, `data-reveal-step`), so hydration is unaffected and no client component is involved. Server components opt in with `data-reveal` / `data-reveal-group` / `data-intro` (shared components take typed `reveal` / `intro` props via `revealAttrs()`). A MutationObserver picks up elements added by client navigation. Tests that measure layout call `finalLayout()` (`tests/e2e/helpers.ts`), which switches reveals off; `reveal.spec.ts` proves the revealed layout is identical.

## 3. Dependencies

`aryan-portfolio/package-lock.json` is the only authoritative lockfile.

### Runtime

| Package              | Version (range → installed) | Purpose                           |
| -------------------- | --------------------------- | --------------------------------- |
| `next`               | 16.4.6                      | Framework (App Router, Turbopack) |
| `react`, `react-dom` | 19.3.0                      | UI runtime                        |
| `motion`             | ^14.14.0 → 14.14.0          | Motion for React (`motion/react`) |
| `lucide-react`       | ^1.81.0 → 1.81.0            | UI icons                          |
| `react-icons`        | ^5.7.0 → 5.7.0              | Brand and tech logos              |

### Development

| Package                                           | Version (range → installed) | Purpose                                                |
| ------------------------------------------------- | --------------------------- | ------------------------------------------------------ |
| `typescript`                                      | ^5 → 5.9.3                  | Strict TS                                              |
| `@types/node`, `@types/react`, `@types/react-dom` | ^20 / ^19                   | Types                                                  |
| `tailwindcss`, `@tailwindcss/turbopack`           | 4.3.3                       | Tailwind v4 via the Turbopack CSS loader (not PostCSS) |
| `eslint`, `eslint-config-next`                    | ^9 / 16.4.6                 | Lint (core-web-vitals and TypeScript rules)            |
| `prettier`                                        | ^3.10.1 → 3.10.1            | Formatting                                             |
| `@playwright/test`                                | ^1.65.1 → 1.65.1            | E2E tests                                              |
| `@axe-core/playwright`                            | ^4.14.1 → 4.14.1            | Automated a11y checks (TR-4)                           |

Not added: `prettier-plugin-tailwindcss` (optional, and not needed yet). Nothing else is added without an entry here.

### Leftovers outside the repository (removed)

The parent folder `MINECRAFT PORTFOLIO/` held a stray `package.json`, `package-lock.json` and `node_modules/` from an earlier `npm install` run in the wrong folder (created 26 Nov 2026 18:17, not under git, containing only `motion`, `lucide-react`, `react-icons`, `@playwright/test` and `prettier`). With the owner's approval they were **removed on 27 Nov 2026**. This also clears the `next build` warning about an ignored lockfile.

## 3a. Next.js configuration (`next.config.ts`)

Checked against the installed 16.4.6 config schema and the docs bundled with that version.

- **Removed** `cacheComponents` (the schema default is `false`), `partialPrefetching`, and `experimental.agentFeedback`. Without them, all routes prerender as static (`○`), which matches AD-2.
- **Kept** the `@tailwindcss/turbopack` CSS loader rule. Tailwind needs it.
- **Added** `images.formats` (AVIF, WebP), `poweredByHeader: false`, and security headers: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and a CSP with only `frame-ancestors 'none'`. The full CSP is tuned in M9.

## 4. Content model (sketch)

```ts
// content/types.ts
export interface ExternalLink {
  label: string;
  href: `https://${string}` | `mailto:${string}`;
}

export interface Project {
  slug: "kavach" | "digivault" | "paysetu";
  title: string; // "KAVACH 2.0"
  subtitle: string; // "SMS Fraud Analysis Platform"
  summary: string; // approved, short
  image: { src: string; alt: string; width: number; height: number };
  githubUrl?: `https://github.com/${string}`; // omitted until confirmed → link not rendered
  liveUrl?: `https://${string}`;
  disclaimer?: string;
}
```

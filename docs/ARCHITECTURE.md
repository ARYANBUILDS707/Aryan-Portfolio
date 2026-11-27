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
│   ├── layout.tsx            # <html>, fonts, SiteFrame, header, footer, metadata base
│   ├── page.tsx              # Home
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   ├── projects/[slug]/page.tsx  # DEFERRED until the six main pages are done
│   ├── experience/page.tsx
│   ├── achievements/page.tsx
│   ├── contact/page.tsx
│   ├── not-found.tsx
│   ├── icon.png  apple-icon.png  opengraph-image.png
│   ├── sitemap.ts  robots.ts
│   └── globals.css           # imports tokens.css + base layers
├── components/
│   ├── layout/               # SiteFrame, SiteHeader, SiteFooter, MobileMenu, SkipLink
│   ├── ui/                   # PixelButton, PixelHeading, NavLink, SocialLinks, BrandMark, ExternalLink
│   ├── scene/                # SceneLayer, Cloud, FloatingIsland, PortalGlow (decorative only)
│   └── sections/             # page-specific compositions
│       ├── home/  about/  projects/  experience/  achievements/  contact/
├── content/                  # typed, centralised content (mirrors docs/CONTENT.md)
│   ├── site.ts               # name, role, tagline, nav, social, metadata, resumeHref
│   ├── home.ts               # Home hero copy (eyebrow, CTA labels and targets)
│   ├── pages.ts              # titles and h1s for the non-Home routes
│   ├── about.ts  projects.ts  experience.ts  achievements.ts  contact.ts
│   └── types.ts
├── lib/
│   ├── fonts.ts              # next/font definitions
│   ├── metadata.ts           # buildMetadata() helper
│   ├── theme.ts              # THEME_COLOR for <meta theme-color> (mirrors --color-gutter)
│   └── cn.ts                 # className join helper (no extra dependency)
├── styles/
│   └── tokens.css            # Tailwind v4 @theme: colours, fonts, radii, shadows, keyframes
├── tests/
│   └── e2e/                  # scaffold.spec.ts now; later: nav, links, a11y, reduced-motion, visual
├── playwright.config.ts      # Chromium desktop (1440×900) + Chromium mobile (Pixel 7), axe
├── .prettierignore
├── next.config.ts
├── eslint.config.mjs
├── tsconfig.json
└── package.json
```

**Why this shape.** `app/` holds routing only, so pages stay short and readable. `sections/` are the page compositions. `ui/` and `scene/` are the reusable building blocks. `content/` is the single typed copy source, and `styles/tokens.css` is the single token source. New pages, or more projects, are added through content and composition without restructuring.

## 2. Architecture decisions

| #     | Decision                                                                                                                                                                  | Rationale                                                                                                                                                                                                                                               |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AD-1  | **One route per page** (`/about`, `/projects` …) instead of a single scrolling page with anchors.                                                                         | The brief defines distinct "pages", and each mockup is one full scene. Routes give per-page metadata and shareable URLs, keep each page's art payload small, and simplify `aria-current`. **Revisit if the mockups show a one-page scroll.**            |
| AD-2  | **Fully static (SSG).** No API routes, server actions or runtime environment variables.                                                                                   | Frontend-only scope. It is the fastest and cheapest option on Vercel and has nothing to secure.                                                                                                                                                         |
| AD-3  | **Content as typed TS modules** in `content/` (`as const satisfies Type`).                                                                                                | Type-checked, no CMS dependency. Optional fields (for example `liveUrl?`) make "render only if confirmed" enforceable in code.                                                                                                                          |
| AD-4  | **Tokens in Tailwind v4 `@theme` (CSS)** as the single source.                                                                                                            | Tokens become utilities (`bg-primary`, `text-cream`) and CSS variables with no duplication in JS.                                                                                                                                                       |
| AD-5  | **CSS-first animation; Motion only for orchestration or pointer parallax**, imported from `motion/react` via `LazyMotion` + `m`.                                          | Keeps JS small. CSS loops are cheap and simple to disable under reduced motion.                                                                                                                                                                         |
| AD-6  | **Lucide for UI icons, react-icons for brand/tech logos** (`react-icons/si`, `react-icons/fa6`). Import per icon.                                                         | Lucide v1 ships no brand icons. Per-icon imports keep tree-shaking effective.                                                                                                                                                                           |
| AD-7  | **One cohesive full-scene illustration per page, plus optional transparent ambient layers** (clouds, small islands, petals, shimmer). Approved for M2, see ASSETS.md §2a. | A single painting keeps lighting and composition faithful to the reference. Separate layers stay small and are only used for motion, which can be switched off under reduced motion. Text is never baked in and no mockup is ever used as a background. |
| AD-8  | **Press Start 2P (display) and Lexend (UI) via `next/font/google`** (both SIL OFL), chosen by side-by-side comparison with the reference (DESIGN.md §3).                  | Self-hosted, no layout shift, licensed. Avoids trademarked Minecraft fonts.                                                                                                                                                                             |
| AD-9  | **No Three.js / WebGL initially.**                                                                                                                                        | Not needed for the look. Large bundle and accessibility cost. Reconsider only after launch.                                                                                                                                                             |
| AD-10 | **Playwright + `@axe-core/playwright`** (dev only) as the test stack. No unit-test runner yet.                                                                            | The site is mostly presentational. E2E, a11y and visual checks give the most confidence. Add Vitest only if logic grows.                                                                                                                                |
| AD-11 | **`cn()` helper hand-written** instead of adding `clsx`/`tailwind-merge`.                                                                                                 | Avoids dependencies for a trivial need. Revisit if variant logic becomes complex.                                                                                                                                                                       |
| AD-12 | **Pixel-cut shapes with `clip-path` on an inner span; the focusable `<a>`/`<button>` stays unclipped.**                                                                   | `clip-path` clips outlines, so this keeps a visible focus ring without extra JS or images.                                                                                                                                                              |
| AD-13 | **Mobile menu = native modal `<dialog>`**.                                                                                                                                | Focus containment, Esc, inert background and top layer for free. Fewer bugs than a hand-rolled focus trap.                                                                                                                                              |
| AD-14 | **Dimensional pixel type with em-based `text-shadow` stacks.**                                                                                                            | Scales with font size, keeps text selectable and accessible, and needs no images or SVG text.                                                                                                                                                           |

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
- **Added** `images.formats` (AVIF, WebP), `poweredByHeader: false`, and security headers: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and a CSP with only `frame-ancestors 'none'`. The full CSP is tuned in M8.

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

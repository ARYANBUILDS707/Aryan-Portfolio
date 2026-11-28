# Requirements — ARYAN.DEV

IDs are stable. Reference them in commits, PRs and tests (for example `FR-NAV-3`).

## 1. Goals

1. A recruiter understands **who Aryan is, what Aryan builds, and how to get in touch** within 10 seconds of landing.
2. The site is memorable through an original, premium Minecraft-inspired voxel identity.
3. It works for everyone, on every device, with or without motion, a mouse or JavaScript.

## 2. Scope

**In scope:** one statically generated, continuously scrolling page with six sections (Home, About & Tech Stack, Projects, Experience, Achievements, Contact) and a site footer, the custom 404 page, three project detail pages (deferred, M7b), the resume and certificate files, SEO metadata, and deployment on Vercel.

**Out of scope:** authentication, a backend or API routes, a database, a CMS, a contact form, a blog, comments, i18n, a dark/light toggle (the site has one theme), Three.js/WebGL, and education content.

## 3. Functional requirements

### Global

| ID       | Requirement                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------ |
| FR-GLB-1 | Every page renders inside the shared `SiteFrame` with `SiteHeader` and `SiteFooter`.                   |
| FR-GLB-2 | All copy and URLs come from `content/`. Components contain no hard-coded content.                      |
| FR-GLB-3 | A link is rendered only if its URL is confirmed in CONTENT.md. No `#` or placeholder hrefs.            |
| FR-GLB-4 | External links open in a new tab with `rel="noopener noreferrer"` and announce this to screen readers. |
| FR-GLB-5 | A custom 404 page in the same visual language links back home.                                         |

### Navigation

| ID       | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-NAV-1 | The header shows the brand (links to `/#home`), **five** section links in this order: Home, About, Projects, Experience, Achievements (`/#home` … `/#achievements`), and the **Let's Build →** CTA, which goes to the Contact section (`/#contact`) from every route. There is **no Contact nav link** on desktop or in the mobile menu (Aryan's M7 decision): Let's Build is Contact's only header link and, while Contact is in view, carries its active state (`aria-current="page"`, drawn pressed in with an underlined label, never colour alone). |
| FR-NAV-2 | The current section (on the root page, tracked while scrolling) or page (on a separate route) is marked with `aria-current="page"` and is visibly distinct.                                                                                                                                                                                                                                                                                                                                                                                              |
| FR-NAV-5 | **Continuous page.** All primary sections live on `/` in order (Home, About & Tech Stack, Projects, Experience, Achievements, Contact) and are reached by natural vertical scrolling. One sticky header; anchor scrolls stop below it; section links scroll smoothly (instantly with reduced motion), update the URL hash, support direct anchor URLs and back/forward, and move focus to the section. No scroll snapping, no hidden overflow.                                                                                                           |
| FR-NAV-6 | `/about`, `/projects`, `/experience`, `/achievements` and `/contact` redirect permanently (308) to their sections (`/#about`, `/#projects`, `/#experience`, `/#achievements`, `/#contact`) so existing links keep working.                                                                                                                                                                                                                                                                                                                               |
| FR-NAV-3 | Below `xl` (1280px), the five links collapse into a menu button (`aria-expanded`, `aria-controls`); Let's Build sits directly under them in the menu (and also in the header from `sm`). Esc closes it, focus is managed, and it closes on navigation.                                                                                                                                                                                                                                                                                                   |
| FR-NAV-4 | A "Skip to content" link is the first focusable element and targets `<main id="main">`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

### Pages

| ID        | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-HOME-1 | Home shows the name (`h1`), role, tagline, **View Resume**, **Explore My World** (goes to `/#about`) and the GitHub, LinkedIn and email icons.                                                                                                                                                                                                                                                                                                                                         |
| FR-HOME-2 | **View Resume** opens `/resume/aryan-singh-resume.pdf` in a new tab. It is hidden until the PDF exists.                                                                                                                                                                                                                                                                                                                                                                                |
| FR-HOME-3 | Home shows the developer avatar and floating castle environment as decorative layers.                                                                                                                                                                                                                                                                                                                                                                                                  |
| FR-ABT-1  | About shows **A Curious Builder**, the approved intro and the signature line.                                                                                                                                                                                                                                                                                                                                                                                                          |
| FR-ABT-2  | The tech stack is a list (`<ul>`) of inventory tiles, scattered visually on `md`+ and in a grid on mobile. DOM order stays logical.                                                                                                                                                                                                                                                                                                                                                    |
| FR-PRJ-1  | Projects shows three independent vertical cards in a row on desktop, in the order KAVACH 2.0, DigiVault, PaySetu.                                                                                                                                                                                                                                                                                                                                                                      |
| FR-PRJ-2  | Each card shows its illustration, title, category, description, a **GitHub** button to the project's own verified public repository (new tab, `noopener noreferrer`, accessible name naming the project; DigiVault named as a team repository) and a **View Project** button.                                                                                                                                                                                                          |
| FR-PRJ-3  | **View Project** opens an accessible on-page details dialog (native modal `<dialog>`: Esc, Close and backdrop close it, focus returns to the button) with README-sourced overview, features, stack and limits, plus the GitHub link. No live-demo links until verified; no unconfirmed contribution claims. `/projects/[slug]` routes stay deferred (M7b).                                                                                                                             |
| FR-PRJ-4  | Projects is the `#projects` section of the continuous page; `/projects` redirects (308) to `/#projects`. Cards: one equal row from xl, two columns on tablets, one on phones; controls ≥ 44px.                                                                                                                                                                                                                                                                                         |
| FR-EXP-1  | Experience shows exactly one card: the Full-Stack Developer Intern role at Dhyana Arc Creation LLP, Jul 2026 – Sep 2026 (machine-readable `<time>`), with the five approved tags. The Social Media Head role is not shown (Aryan's decision, 28 Nov 2026).                                                                                                                                                                                                                             |
| FR-EXP-2  | The card shows the original Dhyana logo supplied by Aryan on a neutral backing set into the grass tile as a transparent derivative with no backing box (decorative, `alt=""`); never an AI recreation. A View Certificate button opens the approved internship certificate PDF in a new tab; it is hidden when no approved certificate is configured.                                                                                                                                  |
| FR-EXP-3  | Experience is the `#experience` block after Projects on `/`; `/experience` redirects (308) to `/#experience`. Layout: scene left and card right on desktop, card then scene on tablet portrait and phones; no horizontal overflow.                                                                                                                                                                                                                                                     |
| FR-ACH-1  | Achievements shows exactly one entry, as the original certificate supports it: 1st Place, Web3 & Privacy Track, Build for Billions Hackathon, NITK Surathkal, 26–27 September 2026. It is never described as an overall hackathon win; the track label always accompanies the event. No fourth-place, education or unrelated entries.                                                                                                                                                  |
| FR-ACH-2  | A View Certificate button (lime primary pixel button, document icon and external-link arrow, ≥44px) opens the original, unaltered certificate image in a new tab (`noopener noreferrer`, accessible name). It is hidden when no approved certificate is configured.                                                                                                                                                                                                                    |
| FR-ACH-3  | Achievements is the `#achievements` block after Experience on `/`; `/achievements` redirects (308) to `/#achievements`. The card is two columns (trophy left) from 1024px and stacked (trophy above) below; heading, labels, ribbon text and buttons are real HTML, and the supplied mockup is never used as an image or background.                                                                                                                                                   |
| FR-CON-1  | Contact is the last `#contact` block of `/`, after Achievements. It shows the CONTACT eyebrow, **Let's Build Together**, the supporting line, three card links (Email `mailto:`, GitHub and LinkedIn in a new tab with `noopener noreferrer`, accessible names that start with the visible text) and two actions: **Send Me an Email** (`mailto:`) and **Back to Top** (`/#home`, smooth, instant under reduced motion). No form, no phone number, no other accounts. Controls ≥ 44px. |
| FR-CON-2  | Layout: portal scene left and cards right from 1024px (the section plus the footer fill one viewport); stacked below (cards, actions, then the scene in flow), actions full width on phones, the email address wraps safely; no horizontal overflow. The portal is a transparent derivative of the supplied mockup with no rectangular edge; the mockup itself is never rendered.                                                                                                      |
| FR-FTR-1  | The site footer (`contentinfo`, after `<main>`) shows **Designed & Built by Aryan Singh** and **Build. Break. Debug. Ship. Repeat.**, centred, with no links. On `/` it sits in Contact's landscape, inside the one frame, and the frame closes beneath it; its text keeps ≥ 4.5:1 against the landscape behind it.                                                                                                                                                                    |

### Motion (M8.1)

| ID       | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FR-MOT-1 | Sections reveal with subtle entrances (opacity plus a 16–24px move or a 0.96 → 1 scale, ease-out, 640ms) when they enter the viewport, once per page load; elements entering together are staggered, elements entering alone are not. Timings live in `styles/tokens.css`.                                                                                                                                                           |
| FR-MOT-2 | Home's text column plays a short load sequence (seven steps, under one second); the artwork and the header are never animated and controls are usable throughout.                                                                                                                                                                                                                                                                    |
| FR-MOT-3 | Content is never hidden without JS, without IntersectionObserver or under reduced motion; keyboard focus never lands on invisible content; direct anchors, back/forward and active-section tracking behave as before; no layout shift, no horizontal overflow.                                                                                                                                                                       |
| FR-MOT-4 | Interactive controls give subtle hover, press and focus feedback (buttons lift 2px, press sinks 2px and flattens the bevel, arrows lean their way; project cards lift 4px with a contained 1.03 illustration zoom; contact cards lift with border emphasis; the nav underline grows into the active link), timed by the `--ix-*` tokens (press 120ms, hover 180ms, nav 200ms, dialog 220ms, ease-out). Settled appearance unchanged. |
| FR-MOT-5 | Informational items (tech tiles, experience tags) may give restrained hover feedback but never look or behave like controls: no link, no tab stop, no pointer cursor.                                                                                                                                                                                                                                                                |
| FR-MOT-6 | Hover effects apply only with a fine hover pointer (no sticky hover on touch); keyboard focus gets non-motion feedback plus the visible focus ring; reduced motion removes every movement (lift, press, nudge, zoom, dialog scale) while keeping colour feedback. The project dialog's transition never delays its function and keeps native Escape, focus containment, backdrop close and focus return.                             |

### SEO and sharing

| ID       | Requirement                                                             |
| -------- | ----------------------------------------------------------------------- |
| FR-SEO-1 | Each page has a unique `title` and `description` from the Metadata API. |
| FR-SEO-2 | Open Graph and Twitter card images, a favicon and an apple-touch icon.  |
| FR-SEO-3 | `sitemap.ts` and `robots.ts`, once the production domain is known.      |
| FR-SEO-4 | `Person` JSON-LD on Home, using only approved facts.                    |

## 4. Non-functional requirements

### Accessibility (WCAG 2.2 AA)

| ID         | Requirement                                                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-A11Y-1 | Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, no skipped heading levels.                                             |
| NFR-A11Y-2 | All functionality works with a keyboard alone. The focus indicator is visible (at least 2px, at least 3:1 contrast) on every interactive element. |
| NFR-A11Y-3 | Text contrast is at least 4.5:1 (large text at least 3:1), including text over art.                                                               |
| NFR-A11Y-4 | Decorative art has `alt=""` / `aria-hidden`. Meaningful images have descriptive alt text.                                                         |
| NFR-A11Y-5 | `prefers-reduced-motion: reduce` disables all non-essential motion (loops, parallax, entrance movement).                                          |
| NFR-A11Y-6 | Icon-only links have accessible names (for example "GitHub profile (opens in new tab)").                                                          |
| NFR-A11Y-7 | Touch targets are at least 44×44px.                                                                                                               |
| NFR-A11Y-8 | Content reflows at 320px width and 200% zoom with no loss of content.                                                                             |
| NFR-A11Y-9 | Zero serious or critical axe violations on every route (Playwright + axe).                                                                        |

### Performance (on Vercel production, mobile, Lighthouse)

| ID         | Requirement                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------- |
| NFR-PERF-1 | Performance ≥ 90, LCP < 2.5s, CLS < 0.1, INP < 200ms.                                                                 |
| NFR-PERF-2 | All pages are statically prerendered. No client data fetching.                                                        |
| NFR-PERF-3 | First-load JS per route ≤ ~120 KB gzip (budget tracked from M1).                                                      |
| NFR-PERF-4 | Images are served via `next/image` with explicit sizes. The hero art uses `priority`, and everything else lazy-loads. |
| NFR-PERF-5 | Fonts use `next/font` (self-hosted, `display: swap`), at most 2 families plus 1 optional mono.                        |
| NFR-PERF-6 | Motion is loaded only in client leaves that need it. Prefer `LazyMotion`/`m` components for tree-shaking.             |

### Responsiveness and browsers

| ID         | Requirement                                                                           |
| ---------- | ------------------------------------------------------------------------------------- |
| NFR-RESP-1 | Layouts are designed for mobile (360–430), tablet (768–1024) and desktop (1280–1920). |
| NFR-RESP-2 | Latest two versions of Chrome, Edge, Firefox and Safari (macOS and iOS).              |
| NFR-RESP-3 | No horizontal scroll at any width of 320px or more.                                   |

### Code quality and security

| ID         | Requirement                                                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| NFR-CODE-1 | TypeScript `strict` with no type errors. ESLint passes with `next/core-web-vitals` and the TypeScript rules. Prettier is clean.            |
| NFR-CODE-2 | Reusable components with typed props. No `any`.                                                                                            |
| NFR-CODE-3 | Every new dependency is justified in ARCHITECTURE.md.                                                                                      |
| NFR-SEC-1  | No secrets and no environment variables needed at runtime.                                                                                 |
| NFR-SEC-2  | Security headers set in `next.config` (CSP suitable for a static site, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`). |
| NFR-CONT-1 | No fabricated information. Content is traceable to CONTENT.md.                                                                             |

## 5. Testing requirements

| ID   | Requirement                                                                                                                                                                                                                                                                |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TR-1 | Playwright smoke test per route (`/` and the 404 page): loads, has one `h1`, and the expected heading text. The root page has one `h1` in total.                                                                                                                           |
| TR-2 | Navigation test: every nav item reaches its section or page, `aria-current` is correct (also while scrolling), and the mobile menu works by keyboard. Scrolling behaviour (anchors, back/forward, sticky header, reduced motion) is covered in `tests/e2e/scroll.spec.ts`. |
| TR-3 | Link integrity: no `href="#"`/empty hrefs, and all internal links resolve (no 404s). External URLs match CONTENT.md.                                                                                                                                                       |
| TR-4 | Accessibility: `@axe-core/playwright` scan on every route (desktop and mobile viewports).                                                                                                                                                                                  |
| TR-5 | Reduced motion: with `reducedMotion: 'reduce'`, there are no running infinite animations and no entrance animations at all (every reveal target visible, untransformed, at load). Covered in `tests/e2e/reveal.spec.ts` and `scroll.spec.ts`.                              |
| TR-6 | Visual regression screenshots for each route at 390, 1024 and 1440 widths, reviewed against the mockups.                                                                                                                                                                   |
| TR-7 | CI-equivalent local gate: `lint`, `typecheck`, `build` and `test:e2e` all pass before a milestone is closed.                                                                                                                                                               |

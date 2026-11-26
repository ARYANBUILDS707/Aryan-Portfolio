# Design System — ARYAN.DEV

> **Status:** Draft v0.1, written from the written brief. **The reference mockups are not in the repository yet** (`docs/references/` was empty at inspection). Every layout rule below marked **[verify]** must be checked against the mockups once they are added, and this file updated to match them.

## 1. Direction

A premium, cinematic, Minecraft-_inspired_ voxel world that is also a clean, professional portfolio. The world sets the mood and the content stays readable. Every screen is a calm scene, such as a floating island under a blue sky, with real HTML content placed in generous open space.

**It is:** cinematic voxel/pixel artwork; royal-blue to ocean-blue skies; cream pixel headings with a subtle green 3D shadow; lime "block" buttons; a rounded outer viewport frame; floating islands, grass blocks, waterfalls, clouds and mountains; spacious layouts.

**It is not:** generic SaaS landing pages, generic gradient cards, heavy glassmorphism, neon cyberpunk, stock photography, dense skill bars or progress meters, or a literal copy of Minecraft's UI, textures, logo or font.

## 2. Colour tokens

Source of truth: `styles/tokens.css` (Tailwind v4 `@theme`). Do not use raw hex values in components.

| Token               | Hex       | Role                                                      |
| ------------------- | --------- | --------------------------------------------------------- |
| `--color-primary`   | `#134080` | Royal blue: primary sky, frame, deep surfaces             |
| `--color-secondary` | `#216C9C` | Ocean blue: gradient partner, secondary surfaces          |
| `--color-navy`      | `#102A45` | Midnight navy: deepest background, text on light surfaces |
| `--color-cream`     | `#FFF5CE` | Cream: headings, primary text on blue                     |
| `--color-lime`      | `#A8E17C` | Lime: primary actions, active states, brand bracket icon  |
| `--color-sky`       | `#C7E6FF` | Sky blue: body text on blue, highlights, horizon haze     |

**Proposed derived tokens.** These are not in the brief and need confirming against the mockups **[verify]**:

| Token                 | Proposed  | Role                                                                    |
| --------------------- | --------- | ----------------------------------------------------------------------- |
| `--color-lime-shadow` | `#5E9A3E` | Darker lime for the heading "dimensional" shadow and button bottom edge |
| `--color-lime-hover`  | `#BCEB97` | Button hover                                                            |
| `--color-frame`       | `#0B1F35` | Outer frame / page gutter, a little darker than navy                    |

### Contrast (measured, WCAG 2.x)

| Pair                        | Ratio   | Result              |
| --------------------------- | ------- | ------------------- |
| Cream on primary            | 9.27:1  | AAA                 |
| Cream on secondary          | 5.20:1  | AA text (AAA large) |
| Cream on navy               | 13.34:1 | AAA                 |
| Sky on primary              | 7.81:1  | AAA                 |
| Sky on navy                 | 11.25:1 | AAA                 |
| Navy on lime (button label) | 9.54:1  | AAA                 |
| Primary on lime             | 6.62:1  | AA (AAA large)      |

Rules: body copy uses cream or sky on primary or navy. Text on secondary must be at least 16px. Button labels on lime are always navy. Text placed over artwork needs a solid or scrimmed backing that keeps these ratios.

### Gradients

- **Sky:** a vertical gradient from `primary` at the top to `secondary` at the horizon, with a soft `sky` haze near the horizon line.
- **Night/portal (Contact):** a gradient from `navy` to `primary`, with the lime/cyan portal glow as the only saturated light source **[verify]**.
- Gradients are page backgrounds only, never card fills.

## 3. Typography

| Role                          | Font                                                                   | Notes                                                                                                                          |
| ----------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Display / headings / wordmark | Pixel font, **candidate: Pixelify Sans** (OFL) or **Silkscreen** (OFL) | Final choice **[verify]** against the mockups. Loaded with `next/font/google`, self-hosted at build. Never the Minecraft font. |
| Body / UI                     | Clean sans, **candidate: Inter** or **Geist** (OFL)                    | Recruiter readability. Pixel fonts are never used for paragraphs.                                                              |
| Mono (code accents)           | **candidate: JetBrains Mono** or Geist Mono                            | Optional, for small labels such as `</>` and tech names.                                                                       |

**Heading treatment:** cream text with a stepped, hard-edged green shadow that reads as a block extrusion, for example `text-shadow: 0 2px 0 var(--color-lime-shadow), 0 4px 0 color-mix(in srgb, var(--color-lime-shadow) 60%, var(--color-navy))`. Keep it subtle (2–6px depth) and scale it with font size. No blur and no glow on headings.

**Type scale (fluid, `clamp`)**, proposed **[verify]**:

| Step      | Use                   | Size                               |
| --------- | --------------------- | ---------------------------------- |
| `display` | Home name             | `clamp(2.75rem, 6vw, 5.5rem)`      |
| `h1`      | Page headings         | `clamp(2.25rem, 4.5vw, 4rem)`      |
| `h2`      | Card / section titles | `clamp(1.5rem, 2.5vw, 2rem)`       |
| `lead`    | Tagline / intros      | `clamp(1.125rem, 1.6vw, 1.375rem)` |
| `body`    | Paragraphs            | `1rem`–`1.125rem`, line-height 1.6 |
| `label`   | Chips, tile names     | `0.875rem`, pixel or mono          |

Measure: paragraphs at most about 60ch. Copy is short by design (see §7).

## 4. Shape, depth and surfaces

- **Viewport frame:** the whole site sits inside a rounded frame (`border-radius` about 24–32px on desktop, 16px on mobile) with a thin `frame` coloured gutter around it, like a screen inside a bezel **[verify radius and gutter]**. The frame is part of the layout, not a background image.
- **Block language:** interactive elements use a "voxel" look, with mostly square corners (2–6px radius), a 3–4px darker bottom edge for depth, and a press-down effect on `:active` (translate 2–3px and shrink the edge).
- **Cards:** solid navy or primary surfaces (85–95% opacity is allowed over art). A thin 1–2px cream or sky outline at low opacity. No large frosted-glass blur. A blur of 8px or less is allowed only to improve legibility over busy art.
- **Inventory tiles (About):** square slots like an inventory grid, with a dark inset bevel, the tech logo centred and the name as a label. Built with CSS, not images.
- **Shadows:** hard-edged, offset shadows (pixel style). Avoid large soft drop shadows.

## 5. Components

| Component          | Description                                                                                                                                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SiteFrame`        | The rounded outer viewport frame and page gutter. Wraps header, `main` and footer.                                                                                                                              |
| `SiteHeader`       | Brand on the left; nav (Home, About, Projects, Experience, Achievements, Contact) in the middle or right; **Let's Build** CTA on the right (goes to `/contact`). Collapses to a menu button on smaller screens. |
| `BrandMark`        | Lime pixel code-bracket icon (`</>`-style, inline SVG) and the cream pixel wordmark **ARYAN.DEV**. Links to `/`.                                                                                                |
| `NavLink`          | Cream text with a lime underline or block indicator for `aria-current="page"`, and a visible focus ring.                                                                                                        |
| `MobileMenu`       | A disclosure panel with focus moved in, Esc to close, focus returned to the toggle, and body scroll locked.                                                                                                     |
| `PixelButton`      | Variants `primary` (lime with navy label) and `secondary` (transparent or navy with cream outline). Renders as `<a>` or `<button>` by usage.                                                                    |
| `PixelHeading`     | A heading with the cream text and green dimensional shadow treatment. Level is set by a prop.                                                                                                                   |
| `SocialLinks`      | GitHub, LinkedIn and email icon buttons (react-icons), each with an accessible name.                                                                                                                            |
| `SceneLayer`       | A positioned decorative image layer (`aria-hidden`, `alt=""`) with optional float, parallax or drift animation.                                                                                                 |
| `InventoryTile`    | One tech item: an icon and a label. Tiles are scattered, not in a rigid line (see §6 About).                                                                                                                    |
| `ProjectCard`      | A vertical card with an illustration on top, title, one-line subtitle, a short description, and links for **Details** (internal) and **GitHub** (external).                                                     |
| `TimelineEntry`    | Role, organisation, dates and a short list of highlights.                                                                                                                                                       |
| `AchievementBadge` | A trophy illustration, the placement, the event, the host and the track.                                                                                                                                        |
| `PortalScene`      | The Contact environment, with a glowing portal made of CSS glow and art layers.                                                                                                                                 |
| `SkipLink`         | "Skip to content". It is the first focusable element.                                                                                                                                                           |

## 6. Page layouts

All pages share `SiteFrame`, `SiteHeader` and a minimal footer. Each page is one cinematic "scene", about one viewport tall on desktop, and grows naturally on mobile. **[verify all compositions]**

### Home `/`

- **Left column (about 45%):** greeting/eyebrow, `h1` **Aryan Singh** (display size), role **Full-Stack Developer**, tagline _"Turning ideas into things that actually work."_, buttons **View Resume** (primary, opens the PDF) and **Explore My World** (secondary, goes to `/about`), and a row of social icons.
- **Right column:** a floating castle island with a waterfall, and the Minecraft-inspired developer avatar standing on or near it. Clouds drift and mountains sit behind.
- The art never covers the text column. On mobile, the art moves above or below the text at a reduced size.

### About `/about`

- `h1` **A Curious Builder**, a short intro of 2–3 short sentences or 3 bullet-like lines, and the signature line **Build. Break. Debug. Ship. Repeat.** styled as a pixel tagline.
- **Tech Stack:** inventory tiles **scattered** across the scene at slightly varied offsets and rotations (±3° or less), grouped loosely (for example frontend, backend, data, tools), sitting on or around grass-block islands. Avoid one straight row, skill bars, percentages and long paragraphs. On mobile the tiles become a tidy wrapped grid (scattering is only for desktop and tablet).

### Projects `/projects`

- `h1` and a short one-line intro.
- **Three independent vertical cards side by side on desktop with generous gaps** (`gap` of 2–3rem or more). Each card is its own object with its own illustration and does not share a container background. Use 2 columns or a horizontal carousel on tablet **[verify]**, and 1 stacked column on mobile.
- Card order: KAVACH 2.0, DigiVault, PaySetu.
- `/projects/[slug]` detail pages (**deferred** until the six main pages are done) reuse the same visual language (illustration header, then sections). Content comes from CONTENT.md only.

### Experience `/experience`

- `h1`, then a vertical timeline or quest-log of entries: **Full-Stack Developer Intern, Dhyana Arc Creation LLP** (primary) and **Social Media Head, THE BIG O (Coding Club)** (secondary, community role).
- Highlights are short tags or lines, not paragraphs.

### Achievements `/achievements`

- One featured achievement, shown large: **1st Place, Build for Billions Hackathon, NITK Surathkal, Web3 & Privacy Track**, with a pixel trophy or podium on an island.
- Only this achievement. No fourth-place or other placements.

### Contact `/contact`

- `h1` **Let's Build Together**, one supporting line, and three large link buttons (Email `mailto:`, LinkedIn, GitHub).
- A glowing portal environment as decoration. **No form.**

### Header and footer

- Header: sticky or static **[verify]**. Height about 72–88px on desktop. A solid or scrimmed background once it overlaps art.
- Footer: a small brand mark, social icons and `© <year> Aryan Singh`. No sitemap clutter.

## 7. Content density

- At most one `h1` and about 60 words of prose per scene above the fold.
- Prefer lists, tags and tiles over paragraphs.
- Every scene has one clear primary action.

## 8. Motion

| Effect                                                 | Technique                                                      | Reduced motion              |
| ------------------------------------------------------ | -------------------------------------------------------------- | --------------------------- |
| Island and avatar idle float (4–8px, 5–8s ease-in-out) | CSS keyframes                                                  | Static                      |
| Cloud drift                                            | CSS keyframes (transform only)                                 | Static                      |
| Waterfall shimmer                                      | CSS background-position or sprite steps                        | Static frame                |
| Portal glow pulse                                      | CSS opacity or box-shadow keyframes                            | Static glow                 |
| Button press and hover                                 | CSS transitions (100–150ms)                                    | Instant colour change only  |
| Page entrance (stagger)                                | CSS `@starting-style` first; Motion if orchestration is needed | No movement; at most a fade |
| Mouse parallax on Home art                             | Motion (`useReducedMotion`), desktop pointer only              | Disabled                    |

Rules: animate only `transform` and `opacity`. Never loop motion on text. Nothing flashes more than 3 times per second. Pause off-screen loops where practical. No scroll-jacking.

## 9. Responsive breakpoints

Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. Design targets: **mobile 360–430**, **tablet 768–1024**, **desktop 1280–1920**. Content max width is about 1280px inside the frame, and the art may bleed to the frame edges.

## 10. Imagery

See [ASSETS.md](ASSETS.md). Art is layered (sky, mountains, island, characters, foreground) as transparent images, so it can be composed responsively and animated per layer. Text is never baked into images.

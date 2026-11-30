# Design System — ARYAN.DEV

> **Status:** v1.2 (M7, 28 Nov 2026). Home, header and the shared system come from the approved reference [`references/home-desktop.png`](references/home-desktop.png) (1672×941). Page references for About, Projects, Experience and Achievements arrived on 27 Nov 2026 (`references/02-…05-*.png`); the Contact mockup arrived on 28 Nov 2026 as `public/images/contact/contact-portal.png` (it is also the source of the portal art; there is no `references/06-contact.png`). Every section is now implemented against its reference; no **[verify]** items remain.

## 0. Reference analysis — `home-desktop.png`

**Image:** 1672×941 px PNG (≈16:9), a single desktop viewport. All "ref px" values below are measured at that size. Implementation writes every metric as `max(floor, ref × --u)`, where `--u` is one reference pixel: the 1672×941 mockup scaled to **fit** the window, `min(100vw / 1672, 100dvh / 941)` (`styles/tokens.css`). The layout matches the reference exactly at 1672×941, scales up without a cap (×1.148 at 1920×1080) and down proportionally, and below 16:9 is width-limited, so it sizes exactly as a vw value would. See §9.

### Visual hierarchy (eye path)

1. **Name** "ARYAN SINGH": two lines of 88px pixel type, cream with an ink outline and a green extrusion. The heaviest element on the page.
2. **Castle island + sun** (centre-right): the brightest area and the focal point of the art.
3. **Character + dog on the grass cliff** (right): directs the gaze back toward the castle.
4. **Lime CTAs** (Let's Build, View Resume): the only saturated yellow-green in the UI.
5. Eyebrow, role, tagline, then the secondary button, socials and nav.

### Layout measurements (ref px, 1672×941)

| Element                | Position / size                                                                              |
| ---------------------- | -------------------------------------------------------------------------------------------- |
| Outer gutter           | 29 left/right/bottom, 20 top; brighter blue (`#0261BE`) than the frame interior              |
| Frame                  | Thin bright line (≈2px core `#92E9FD` + 1px antialiased falloff), no halo; corner radius ≈44 |
| Header                 | Brand at x=92 (61 inside frame); Let's Build box 1367–1585 × 48–109 (218×61)                 |
| Brand                  | Bracket icon 60×44; 18 gap; wordmark ≈217 wide (9 glyphs ≈24–26px pixel font)                |
| Header divider         | 1px cream ≈40% opacity, ≈30 tall, 50 after the wordmark                                      |
| Nav (5 items in ref)   | Text ≈22px semibold, centred between divider and CTA (centre x≈903); gaps ≈72                |
| Active nav             | Lime text + 4px lime bar, ≈13px wider than the label each side, ≈10px below the text         |
| Hero column            | x=160 (129 inside frame), ≈500 wide                                                          |
| Eyebrow "HELLO, I'M"   | Top y≈168, 26px bold, tracking ≈0.3em                                                        |
| Name                   | Lines at y 215–300 and 315–405 (cap ≈85 incl. outline), ≈440 wide                            |
| Role                   | y≈437–458, 27–28px bold, tracking ≈0.28em, 160→655                                           |
| Ornament divider       | y≈492; two 2px cream lines with a pixel four-petal ornament (≈26px) centred                  |
| Tagline                | y≈525–583, ≈29px regular, line-height ≈1.22, breaks after "things"                           |
| CTAs                   | y 622–692 (70 tall); View Resume 298 wide, Explore My World 345 wide, 30 gap                 |
| Social tiles           | y 717–777; 64×64, 15 gap                                                                     |
| Castle island          | ≈715–1215 × 235–700, waterfalls falling to ≈700; sun disc centre ≈(985, 300), r≈150          |
| Character + dog        | ≈1150–1600 × 380–690, seated on the grass cliff                                              |
| Grass cliff + flowers  | ≈900–1640 × 640–912 (bleeds out of the frame bottom-right)                                   |
| Cherry tree            | Canopy ≈1205–1640 × 120–300; trunk at the right frame edge                                   |
| Small floating islands | Left ≈675–785 × 295–410; right ≈1165–1255 × 225–310                                          |
| Mountains + forest     | Along the bottom-left, ≈30–900 × 780–912                                                     |

## 1. Direction

A premium, cinematic, Minecraft-_inspired_ voxel world that is also a clean, professional portfolio. The world sets the mood and the content stays readable. The left ~40% of each scene is kept calm, solid blue sky for text; the art lives on the right and bleeds into the frame edges.

**It is:** cinematic voxel artwork, royal-to-ocean blue skies, cream pixel lettering with ink outline and green block extrusion, lime pixel-cut buttons, dark outlined secondary buttons, a thin rounded sky-blue frame with minimal glow, and floating islands, waterfalls, clouds and mountains.

**It is not:** generic SaaS layouts, gradient cards, heavy glassmorphism, neon cyberpunk, stock photography, skill bars, or a literal copy of Minecraft's UI, textures, logo or font.

## 2. Colour tokens

Source of truth: [`styles/tokens.css`](../styles/tokens.css) (Tailwind v4 `@theme`). Components never use raw hex values.

### Brand palette (brief)

| Token               | Hex       | Role                                            |
| ------------------- | --------- | ----------------------------------------------- |
| `--color-primary`   | `#134080` | Royal blue (semantic; deep surfaces)            |
| `--color-secondary` | `#216C9C` | Ocean blue (semantic)                           |
| `--color-navy`      | `#102A45` | Midnight navy                                   |
| `--color-cream`     | `#FFF5CE` | Headings, text on blue (ref measures `#FCF0C8`) |
| `--color-sky`       | `#C7E6FF` | Highlights, secondary text                      |
| `--color-lime-soft` | `#A8E17C` | The brief's lime; kept for soft accents         |

### Reference-measured palette

| Token                        | Hex       | Measured from                                      |
| ---------------------------- | --------- | -------------------------------------------------- |
| `--color-lime`               | `#B7F35C` | Lime button fills                                  |
| `--color-lime-bright`        | `#CFF56A` | Active nav text and underline; also the focus ring |
| `--color-lime-highlight`     | `#E4FB87` | 1–2px top bevel on lime buttons                    |
| `--color-lime-shade`         | `#3F7F1A` | 3px bottom bevel on lime buttons                   |
| `--color-ink`                | `#0A1A1F` | All outlines; text on lime                         |
| `--color-extrude`            | `#1E4816` | Green extrusion on pixel type                      |
| `--color-panel`              | `#0B2D5C` | Secondary button and social tile fill              |
| `--color-scene-top`          | `#013469` | Frame interior, top                                |
| `--color-scene-mid`          | `#014B92` | Frame interior, middle                             |
| `--color-scene-low`          | `#015CAF` | Frame interior, lower                              |
| `--color-scene-glow`         | `#0A6FC4` | Bloom behind the sun                               |
| `--color-gutter`             | `#0261BE` | Outside the frame                                  |
| `--color-frame-line`         | `#92E9FD` | Frame border and its subtle falloff                |
| `--color-lime-hover`         | `#C6F977` | Lime button fill on hover                          |
| `--color-panel-hover`        | `#12407A` | Secondary button fill on hover                     |
| `--color-gutter-top`         | `#01407F` | Gutter gradient, top                               |
| `--color-gutter-low`         | `#0157A6` | Gutter gradient, bottom                            |
| `--color-contact-card`       | `#0C3B6F` | Contact card fill (Contact mockup, measured)       |
| `--color-contact-card-hover` | `#124A85` | Contact card fill on hover                         |
| `--color-contact-line`       | `#8CC5F4` | Contact card outline and rule (measured)           |

> **Approved (M1 acceptance):** keep the brighter reference lime `#B7F35C` as `--color-lime`. The brief's `#A8E17C` remains available as `--color-lime-soft`. The scene gradient uses the measured blues.

### Contrast (WCAG 2.x, measured)

| Pair                                  | Ratio   | Result      |
| ------------------------------------- | ------- | ----------- |
| Ink on lime (button labels)           | 13.54:1 | AAA         |
| Cream on scene-top                    | 11.32:1 | AAA         |
| Cream on scene-mid                    | 7.93:1  | AAA         |
| Cream on scene-low                    | 6.09:1  | AA (AAA lg) |
| Cream on panel (secondary buttons)    | 12.44:1 | AAA         |
| Lime-bright on scene-mid (active nav) | 6.98:1  | AA (AAA lg) |
| Lime-bright focus ring on scene-low   | 5.37:1  | ≥3:1 ✓      |
| Cream on navy                         | 13.34:1 | AAA         |

Text placed over artwork in later milestones needs a scrim or calm sky behind it to keep these ratios.

### Scene background

The frame interior is a vertical gradient `scene-top → scene-mid (48%) → scene-low`, plus a radial `scene-glow` bloom at 59% / 32% (where the sun sits). The gutter outside the frame is a brighter blue gradient (`gutter-top → gutter → gutter-low`), as in the reference. Production artwork sits on top of this gradient (see ASSETS.md).

## 3. Typography

| Role                              | Font                                  | Why                                                                                                                                                                                                                 |
| --------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name, page headings, wordmark     | **Press Start 2P** (SIL OFL 1.1), 400 | Closest licensed match: heavy 1/8-em strokes, stepped "A"/"R" tops, near-square cells, tight letter gaps. Compared side by side with Silkscreen, Pixelify Sans, Tiny5, Jersey 10, Workbench, Bytesized and Micro 5. |
| Nav, buttons, eyebrow, role, body | **Lexend** (SIL OFL 1.1), variable    | Matches the reference's geometric sans: double-storey "a", single-storey "g", round "o", wide semibold. Compared with Outfit, Poppins, Plus Jakarta Sans, Nunito, Manrope, Figtree and Sora.                        |

Both load through `next/font/google` (self-hosted at build, `display: swap`), in [`lib/fonts.ts`](../lib/fonts.ts). The Minecraft font is never used.

### Type specs (ref px at 1672 → `max(floor, ref × --u)`)

| Use              | Font / weight  | Size (ref)                             | Tracking | Notes                                                                                  |
| ---------------- | -------------- | -------------------------------------- | -------- | -------------------------------------------------------------------------------------- |
| Name (`display`) | Press Start 2P | 88 (floor 32px), lh 1.12               | 0        | Uppercase, `.text-pixel-3d`. 88px makes glyph pixels exactly 11px                      |
| Page heading     | Press Start 2P | 60 (floor 28px)                        | 0        | `.text-pixel-3d`                                                                       |
| Title (`title`)  | Press Start 2P | 40 (floor 26px), lh 1.25               | 0        | About h1, **mixed case** (`PixelHeading uppercase={false}`; default stays uppercase)   |
| Wordmark         | Press Start 2P | 26 (floor 15px)                        | 0        | The "." gets −0.3em side margins so it reads ARYAN.DEV                                 |
| Eyebrow          | Lexend 700     | 26 (floor 15px)                        | 0.3em    | Uppercase                                                                              |
| Role             | Lexend 700     | 27 (floor 14px)                        | 0.28em   | Uppercase, one line                                                                    |
| Tagline          | Lexend 400     | 28 (floor 18px), lh 1.22               | 0        | Max 13.6em, so it breaks after "things"                                                |
| Nav              | Lexend 600     | 22.5 (floor 15px)                      | 0        | Six items. Labels sit 8u above the CTA centre line; underline 13u under the caps (ref) |
| Buttons          | Lexend 600     | md 22 (floor 15px), lg 23 (floor 16px) | 0        | Hero CTAs 72u tall, 28u apart; social tiles 66u, 14u apart, icons 32u                  |

### Dimensional pixel type (`.text-pixel-3d`)

The reference lettering has four layers, measured on the name (now 88px):

1. A **cream fill** (`#FCF0C8`), made heavier with a **faux-bold stroke in the same colour**: `-webkit-text-stroke: 0.0227em` (2px at 88px), which widens each glyph pixel by 1px per side. This matches the reference's thicker strokes and tighter counters. Because the stroke is the same colour as the fill, edges stay on whole pixels and `paint-order` support doesn't matter. Variants with a heavier outline only were rejected, since they thicken the dark contour, which the reference doesn't do.
2. A **2px ink outline** (`#0A1A1F`), which is 0.025em.
3. A **green extrusion down and to the right**, about 11–13px deep. That's 0.125em, exactly one glyph pixel of Press Start 2P (8 units per em). Its colour is a flat `#1E4816`.
4. A **thin ink outline around the extrusion**.

It's implemented with a stacked `text-shadow` in **em units**, so it scales with any font size:

- 8 shadows at ±0.025em draw the outline.
- 10 shadows stepping from (0.0125em, 0.0125em) to (0.125em, 0.125em) draw a solid extrusion.
- 4 ink shadows at about 0.14–0.15em close the extrusion's far edge.

The approach is static, has no blur, needs no images, works in every browser and keeps the text selectable. Headings get `padding: 0 0.15em 0.15em 0` so the extrusion isn't clipped.

## 4. Shape language

- **Viewport frame:** `.site-frame`. A 2px `frame-line` (`#92E9FD`) border with radius 44u (floor 18px) and a subtle falloff (1px ring at 18% opacity and a 5px glow at 20%). The heavy neon halo was removed in M1 acceptance to match the reference. Gutter: 29u (floor 8px) at the sides and bottom, 20u (floor 8px) at the top. The border stays 2px at every size.
- **Pixel-cut boxes:** `.pixel-box`. Every corner is cut as a **3-step staircase** using `clip-path`, with step size `--notch` (2px, or 3px from xl up). The element paints the ink outline. `::before` paints the fill inset by 2px with the same notch, plus the bevels.
  - **Primary** (`.pixel-box--primary`): lime fill, `lime-highlight` 2px top bevel, `lime-shade` 3px bottom bevel, ink label.
  - **Secondary** (`.pixel-box--secondary`): ink outline, then a 2px cream inner line, then `panel` fill, with a cream label.
- **Press:** `.pixel-press` sinks 2px on `:active`. Because `clip-path` also clips outlines, the focusable `<a>`/`<button>` is the unclipped wrapper and carries the focus ring. The clipped `.pixel-box` sits inside it.
- **Focus:** a 3px `lime-bright` outline with a 3px offset on every interactive element.
- **Hover:** lime fill lightens to `lime-hover` (`#C6F977`) and the panel to `panel-hover` (`#12407A`). Nav text turns lime with a 50% cream underline preview.

## 5. Components (implemented in M1)

| Component      | File                                                                    | Notes                                                                                     |
| -------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `SiteFrame`    | [components/layout/SiteFrame.tsx](../components/layout/SiteFrame.tsx)   | Gutter, thin rounded frame, scene gradient                                                |
| `SiteHeader`   | [components/layout/SiteHeader.tsx](../components/layout/SiteHeader.tsx) | Brand, divider, centred nav (xl+), Let's Build (sm+), menu button (<xl)                   |
| `NavLinks`     | [components/layout/NavLinks.tsx](../components/layout/NavLinks.tsx)     | `aria-current="page"`, lime underline (bar) or left rail (stack)                          |
| `MobileMenu`   | [components/layout/MobileMenu.tsx](../components/layout/MobileMenu.tsx) | Native modal `<dialog>`: focus contained, Esc closes, focus returns, closes on navigation |
| `SkipLink`     | [components/layout/SkipLink.tsx](../components/layout/SkipLink.tsx)     | First tab stop, targets `#main`                                                           |
| `BrandMark`    | [components/ui/BrandMark.tsx](../components/ui/BrandMark.tsx)           | Pixel `</>` SVG (16×12 grid) and Press Start 2P wordmark                                  |
| `PixelButton`  | [components/ui/PixelButton.tsx](../components/ui/PixelButton.tsx)       | `primary`/`secondary`, `md`/`lg`, icons, internal (`next/link`) or external               |
| `PixelHeading` | [components/ui/PixelHeading.tsx](../components/ui/PixelHeading.tsx)     | `display`/`page`/`section` sizes, `.text-pixel-3d`                                        |
| `PixelDivider` | [components/ui/PixelDivider.tsx](../components/ui/PixelDivider.tsx)     | Cream lines and a pixel four-petal ornament (11×11 grid)                                  |
| `SocialLinks`  | [components/ui/SocialLinks.tsx](../components/ui/SocialLinks.tsx)       | 64px secondary tiles: GitHub, LinkedIn (react-icons/fa6), Email (Lucide `Mail`)           |
| `HeaderCta`    | [components/layout/HeaderCta.tsx](../components/layout/HeaderCta.tsx)   | Let's Build (header + menu): `/#contact`, Contact's active state (M7)                     |
| `SiteFooter`   | [components/layout/SiteFooter.tsx](../components/layout/SiteFooter.tsx) | Credit and motto, `contentinfo`, in Contact's landscape on `/` (M7)                       |

Icons in buttons (Lucide): `FileText` + `ArrowUpRight` (View Resume), `Gamepad2` + `ArrowRight` (Explore My World), `ArrowRight` (Let's Build).

Section components (M2–M7) live with their sections under `components/sections/` (e.g. `ContactSection`, `ContactCard`, `ContactScene`, `ContactDivider`). The footer, decided in M7 from the Contact mockup, is `SiteFooter`. `PageStub` was removed in M7 (no stub routes remain).

## 6. Page layouts

### Header (all pages)

- **≥1280 (xl):** brand, then a divider, then **five** links (Home, About, Projects, Experience, Achievements) centred in the remaining space, then Let's Build. Nav text 22.5u; gaps `--nav-gap` = 52u, as measured on the Contact mockup (M7; it was 40u for six links). There is no Contact link (M7 decision): Let's Build is Contact's only header link.
- **640–1279:** brand + Let's Build + menu button.
- **<640:** brand + menu button. In the menu, Let's Build sits directly under the five links (in reach without scrolling), then the social tiles at the bottom.
- **Let's Build active state (M7):** while Contact is the section in view, Let's Build is `aria-current="page"` and drawn **pressed in** (sunk 2px, lime-shade bevel on top, no bottom bevel) with its **label underlined** (like a nav link's bar), so the state never relies on colour; no nav link shows active then.
- **Sticky** (continuous page, M3 revision): one header for the whole page, `position: sticky` at the top of the viewport inside the frame. At the top of the page it is transparent over Home's sky, exactly as in the reference; once the page scrolls it shows a solid sky panel (`--color-scene-top` at 94%, a faint frame-line edge and a soft shadow) so it stays legible over the sections beneath. Its height is the `--header-h` token (padding + 48px menu button below xl, padding + 61u CTA from xl).
- Links: Home → `/#home`, About → `/#about`, Projects → `/#projects`, Experience → `/#experience`, Achievements → `/#achievements`; Let's Build → `/#contact`. The logo goes to `/#home`. The active item follows the section in view.

### Home `/`

- **Desktop (xl, 1280px+):** the text column on the left, using the measurements in §0. Behind the whole frame interior sits one **full-scene illustration** (`home-scene.png`): sky, sun, castle island with waterfalls, the character and dog, the grass cliff, the cherry tree and the mountains. It spans the full window (frame and gutters) and the frame clips it. The left 42% and the CTA band stay quiet (ASSETS.md §2a). The responsive strategy (final, M2):
  - **16:9 and wider** (1920×1080, 2560×1440, 1672×941, 1366×768, 1280×720): `object-fit: cover`, anchored right-centre. The painting and the text share one scale, so the approved composition is exact; only sky and ground rows crop on wider windows.
  - **Taller than 16:9** (laptops: 1512×982, 1440×900, 1280×800, up to 5:4): `cover` would scale the painting by height and crop its left side, pushing the castle and small island into the text. Instead it is **width-fitted** (`object-fit: contain`), **bottom-anchored**, at the same scale as the text (`--u`), so every subject keeps its reference position relative to the text and nothing on the right is cropped. The strip it leaves at the top (`--u-slack` tall) is CSS sky, `scene-top → scene-art-edge` (the painting's measured top-edge colour), and the painting fades in over up to 48u, so there is no seam. Media query: `(width >= 1280px) and (aspect-ratio < 1672 / 941)`, so exactly 16:9 keeps the cover rules.
  - **Hero spacing on taller windows:** the column follows the lowered painting but lags it by `--u-lag` = min(40% of the slack, 50u). That keeps the header from floating over an empty band on laptops while holding the reference clearances on very tall windows. The lag is shared out below the divider: ½ before the CTAs, ¼ before the socials, ¼ left at the bottom.
  - **Clearances held at every desktop size** (`tests/e2e/home.spec.ts`, plus a live-resize sweep of 1,793 window sizes from 1280×700 to 2560×1500): no hero text, divider, CTA or social tile within 24u of the small island, castle slab or waterfall; the character and dog fully inside the frame; continuous change while resizing (≤ 8px per 8px step).
  - **Known trade-off:** on very tall windows (5:4, e.g. 1280×1024) a tall band of plain sky sits between the header and the hero. The topmost cherry petals at the far right fade into the sky strip on all taller windows.
- **Which scene a window gets** (`lib/scene.ts`, mirrored by the `scene:` Tailwind variant in `app/globals.css`). The two queries are exact complements, so exactly one artwork is ever downloaded:
  - **Desktop scene** (`home-scene.png`): every window from 1280px up (the frozen desktop layout above), plus **tablet landscape**, 1024px and up, wider than tall (1024×768, 1180×820).
  - **Portrait scene** (`home-scene-mobile.png`): everything else, i.e. **phones and tablet portrait** (360–430 phones, 768×1024, 820×1180).
- **Tablet landscape (1024–1279, wider than tall):** the desktop composition and rules above (width-fitted on 4:3/3:2, sky strip, hero lag), with the mobile menu instead of the six-item nav. One tablet-only adjustment (`tabletland:` variant): the hero CTAs use their exact reference proportion (44px tall at 1024) instead of the 48px/16px phone floors, which pushed Explore My World to 3px from the waterfall. Tightest text-to-art clearance across 1024–1279 is now 29px (38u). Known trade-off: 4:3 (1024×768) has a tall band of plain sky under the header, as on 5:4 desktops.
- **Phones and tablet portrait:** the text column first, then the portrait scene **in flow** under it, full frame width, at its own aspect ratio (never cropped or stretched; the box reserves its height, so no layout shift). Its top ~28% is plain sky: the box slides up behind the end of the hero by 43% of its width (= 28% of its height) and fades in over its top 16% (`.home-scene-portrait`), so the castle starts just under the social icons with no empty band and no seam. The hero sits above it (`z-10`). The page scrolls naturally; castle, character, dog and cherry tree are all fully visible. On windows taller than the content the scene sits at the frame bottom (`mt-auto`).
  - **Type on the portrait layout:** the name follows the window width, `--text-display` = 9vw, 32–64px (32px at 360, 35px at 390, 39px at 430, 64px on tablet portrait). Eyebrow, role and tagline follow the name (`--u-text`) above their px floors, so phones are unchanged and tablet portrait gets a balanced hierarchy (role 19.6px, tagline 20.4px at 768). CTAs stack below `sm` and sit in one row from `sm`; all controls are at least 44px.
- **Status (27 Nov 2026):** desktop, tablet and phone layouts are implemented with the delivered artwork. Ambient layers and motion are not started.

### About, Projects, Experience, Achievements, Contact

### Continuous page (M3 revision, 27 Nov 2026)

- **Order:** Home, About & Tech Stack, Projects, Experience, Achievements, Contact (all built), then the site footer. All on `/`; see ARCHITECTURE.md §2b.
- **One frame** around the whole scrolling document (rounded at the very top and bottom), **one sticky header**, sections transparent over **one continuous sky**: the frame's vertical gradient (`scene-top → scene-mid → scene-low`) spans the whole page and the sun bloom stays in the first viewport. No per-section boxes or repeated frames.
- **Environmental blending (reusable; M3 refinement, 27 Nov 2026).** The page must read as one world, never as stacked pages. Three rules, used for every section boundary:
  1. **One sky.** Sections and seams are transparent (no backgrounds of their own); only the frame paints the sky. Nothing may fade _to a colour_: decorative art fades _to transparency_, so the shared sky shows through and there is no colour break. **The sky never stretches with the page** (fixed in M4): the frame gradient spans `--sky-span` (desktop: exactly the approved M3 header + Home + seam + About; below lg: 2240px, the measured M3 phone pages) and then holds `scene-low`; the gutter gradient on `<body>` spans the same plus the gutters and holds `gutter-low`. Adding a section can't recolour the ones above (Home and About are pixel-identical to M3 after M4).
  2. **Dissolve the art, eased.** A section's decorative scene layer gets `.env-fade` and sets `--env-fade-bottom` (and/or `--env-fade-top`) to `var(--seam-fade)`: 190u at the reference, **clamped 120–220px** (120px on phones and tablets, ~164px at 1440, 190px at 1672, 218px at 1920). The mask keeps the art strong through the first third of the fade (80% → 45% → 14% → 0%), so it thins out like distance haze rather than a gradient band, and reaches full transparency before the layer's edge. Fade lengths are `@property` lengths (typed, not inherited).
  3. **Open sky between sections.** A `SectionSeam` (decorative, `aria-hidden`) of `--seam-gap` (72u, min 40px) sits between every pair of `PortfolioSection`s. It belongs to neither section, so anchor jumps and each section's own composition are untouched, and the next section's content never starts against the previous art.
  - **Home → About today:** Home's desktop scene layer (painting, sky wash and sky strip together) and the portrait painting dissolve over `--seam-fade`; the About landscape uses the same class for its top 40%. The fade sits in the bottom of Home's first viewport, so the lowest forest and cliff thin out; the approved composition above it is unchanged.
  - **Measured:** `tests/e2e/transition.spec.ts` samples the rendered pixels across the seam at five desktop/tablet sizes and on phones: no row-to-row colour step ≥ 8 (out of 255) over the fade's last third and the seam, Home's last rows match the open sky (< 6), seam ≥ 40px, fade 120–220px, all sections transparent.
- **Sizing:** Home is exactly the first viewport. On desktop (lg+) About is one viewport tall below the sticky header (`100svh − --header-h`), so an anchor jump shows the whole composition at once. Phones and tablets keep natural content height and scroll.
- **Motion:** section links glide (`scroll-behavior: smooth`); `prefers-reduced-motion` makes them instant. No scroll snapping.

**About & Tech Stack `#about` (M3, implemented against `references/02-about.png`)**

- **Desktop (lg, 1024px+):** content up to 1460u wide, centred. Two columns: the cabin card (620u wide at the painting's own 16:9 ratio, radius 40u, 4u cream border, soft ink shadow) and, 64u to its right, eyebrow ABOUT ME (Lexend 700, 19u, 0.3em), the h1 "A Curious Builder" (Press Start 2P 40u, mixed case, green extrusion), three paragraphs (Lexend 21u/1.3, up to 740u wide, p3 on one line as in the reference) and the signature frame (3u lime line with a 2px ink edge inside and out, radius 12u, pixel "66 … 99" marks in lime, Press Start 2P 15u text).
- **Tech Stack:** the h2 TECH STACK (Lexend 700, 22u, 0.3em) between two 245u cream rules with the four-petal pixel ornament on each side (`PixelOrnament`, shared with `PixelDivider`). Ten tiles (`tech-tile-trimmed.png`, ~136u wide, real logo 38u and Lexend 18u label over the stone face, short soft drop shadow).
  - **Staggered rows from md (768px) up:** an 11-column grid where every tile spans two columns. Upper-row tiles (TypeScript, React, Next.js, Node.js, PostgreSQL) start on odd columns, lower-row tiles (Prisma, Redis, FastAPI, Tailwind CSS, Playwright) on even columns, so the lower row sits half a step right. Small static drops (0–14u) give the reference's gentle arc; with the 12u row gap every pair of tiles stays at least 8u apart. No absolute positioning, no connecting lines, no animation.
  - **Phones:** a centred wrapping row of 100px tiles (2–3 per row), no stagger.
- **Landscape:** `LandscapeFooter` (reusable, `components/ui`) spans the full frame width at the bottom edge, behind the content, and fades in over its top 40%, so it reads as the lower part of the scene rather than a banner. Below lg the page keeps a bottom padding of 12% of its width so the grassy foreground shows under the tiles.
- **Fit:** on 16:9 and 16:10 desktops (1280–2560) the whole About composition fits the viewport below the sticky header; tablets and phones scroll naturally. Headings on the continuous page: "A Curious Builder" is an `h2` (the page's `h1` is the Home name) and TECH STACK an `h3`; visuals unchanged.
- **Tablet:** 1024×768 keeps the two columns (px floors apply); 768×1024 stacks the intro (cabin first) and keeps the staggered tiles.
- **Phones:** cabin, then text; the h1 wraps to two lines; the signature frame is full width with the motto on two balanced lines.

**Projects `#projects` (M4, implemented against `references/03-projects.png`)**

- **Heading group (centred):** eyebrow PROJECTS (Lexend 700, 19u, 0.3em), "Things I've Built" (`PixelHeading` size `feature`, 44u, mixed case, green extrusion), subtitle (Lexend 22u, cream).
- **Cards:** three independent cards, KAVACH 2.0 · DigiVault · PaySetu, content up to 1436u wide with 35u gaps. Each: 3u cream border, 28u radius, deep-blue body (`panel` mixed 22% toward `scene-mid`), soft ink shadow; the illustration fills the top at 16:9 (`object-fit: cover`, never stretched); pixel title (34u, mixed case, h3); outlined category with a Lucide icon (shield, layers, credit card); centred description (Lexend 19u/1.38, max 34ch); **View Project** (lime, `PixelButton` size `sm`, 50u / ≥44px) and **GitHub** (dark-blue, GitHub mark) pinned to the bottom so every card in a row lines up.
- **Layout:** one row of three equal cards from xl (1280px, fits the viewport below the sticky header from 1280 to 1920); two columns from md with the third card centred (1024 and 768); one column on phones (max 460px). No carousel.
- **Details:** View Project opens a native modal `<dialog>` on the page (no route change): name, category, artwork, overview, problem (when documented), "What's built", tech-stack chips, "Status and limits", and the GitHub button. Escape, Close and the backdrop close it; focus returns to View Project. The panel scrolls inside on short screens.
- **Environment:** About's landscape now dissolves at its bottom too (`LandscapeFooter fadeBottom`), a `SectionSeam` of open sky follows, and Projects has its own copy of the shared landscape **mirrored** (`LandscapeFooter mirror`) behind the lower cards, so the scenery doesn't read as a repeat and no mountain covers content (cards are opaque and above it).

**Experience `#experience` (M5, implemented against `references/04-experience.png`, reduced to one card)**

- **Content decision:** only the Dhyana internship is shown (CONTENT.md, Experience). The reference's second card (leadership) is gone, so the composition is rebalanced around one card instead of leaving its slot empty.
- **Heading group (centred):** eyebrow EXPERIENCE (Lexend 700, 19u, 0.3em), "My Journey So Far" (`PixelHeading` size `feature`, 44u, mixed case, green extrusion), the subtitle (Lexend, cream), then the `PixelDivider`.
- **Internship card** (`InternshipCard`, an `<article>` labelled by its role): the notched `.pixel-box` shape (`--s` 6u, 2px frame line, deep-blue fill `panel` 82% toward `scene-mid`), soft drop shadow. Header row: the grass tile (`experience-tile-trimmed.png`, 150u, ≥104px) with the **original Dhyana emblem set into its stone face** (transparent derivative, centred, no backing box, lit by a soft elliptical cream glow that fades to nothing; ASSETS.md); a thin vertical rule; the role (`PixelHeading` size `card`, 30u, ≥20px, mixed case, h3), the company, and the dates in an outlined pill with a calendar icon (`<time>` elements). Below a rule: five outlined tags with Lucide icons, centred and wrapping. Then **View Certificate**, centred under the tags: the lime primary `PixelButton` (size `sm`, 50u / ≥44px) with a document-badge icon and the same up-right arrow as View Resume, opening the PDF in a new tab. It renders only while `certificate` is set in `content/experience.ts`. The card grows to fit it (it still fits one viewport on 16:9 and 16:10 desktops); on phones the header stacks (tile above the text).
- **Scene** (`ExperienceScene`, decorative, `aria-hidden`): the lantern cliff with the avatar.
  - **Desktop (lg, 1024px+):** the section is one viewport tall below the header. The scene is absolutely positioned at the bottom-left, full section height, at its own aspect ratio. It is opaque, so CSS masks dissolve it: its top fades in over 32% of its height, and a horizontal mask (solid to 36%, transparent by 58%) dissolves its right side into the sky, intersected (`mask-composite: intersect`), so no rectangle edge shows. The card (≤820u, ≥300px) sits right of the avatar and cliff. From 1280 it is centred in the content width; at 1024–1279 it is right-aligned so it clears the avatar.
  - **Tablet portrait and phones:** the card (up to 640px, full width on phones) comes first, then the scene in flow under it at full width. It slides up 16vw (≤80px) behind the card's end and fades in over its top 34%.
- **Landscape:** a third copy of the shared `LandscapeFooter`, `wide` variant (scaled 1.35× from the bottom-right corner) so the right side has rolling ground under the card and it doesn't read as a repeat of Projects; desktop only (below lg the scene fills that role). Projects' landscape now also dissolves at its bottom (`fadeBottom`) into the Projects→Experience `SectionSeam`.
- **Measured:** `tests/e2e/experience.spec.ts` (copy, one card, logo, tags, layouts at 1920–1024, 768 and phones, redirect, nav, axe) and the Projects→Experience seam in `transition.spec.ts`.

**Achievements `#achievements` (M6, implemented against `references/05-achievements.png`)**

- **Content:** one achievement, exactly as the original certificate supports it (CONTENT.md): 1st Place, Web3 & Privacy Track, Build for Billions Hackathon, NITK Surathkal, 26–27 September 2026. Never an "overall win": the track label sits directly under the event name.
- **Heading group (centred):** eyebrow ACHIEVEMENTS (Lexend 700, 19u, 0.3em), "Quest Completed" (`PixelHeading` size `feature`, 44u, mixed case, green extrusion) and the `PixelDivider` (620u). Two original pixel clouds beside the heading and a small one lower right (`PixelClouds`, SVG, desktop only, static).
- **Card** (`AchievementCard`, an `<article>`): the notched `.pixel-box` shape with a thin golden line (`--color-gold-border`, 3u, corner step 5u) over a dark navy vertical gradient (`--color-achievement-top` → `-bottom`, measured from the mockup), soft drop shadow. 1170u wide, ~470–520u tall.
  - **Trophy** (`AchievementTrophy`): the golden voxel trophy with laurels, stone pedestal and grassy platform on the left 57% of the card, standing on its floor, plus a grass chunk in the bottom-right corner. Both are transparent derivatives of the supplied mockup keyed against the card gradient (ASSETS.md), so they sit straight on the fill with no rectangle; the faint light rays at the top fade out so a taller card never shows where the art starts.
  - **Information** (right 44.5%, centred): the golden **ribbon** (`AwardRibbon`: swallow-tailed band, crown and two sparkle pairs as one decorative inline SVG in the gold tokens; "1st Place" as real Press Start 2P text in `--color-gold-ink`, sized by the ribbon's own width via container query units), the event (Lexend 800, 40u, capitals, two lines), the track (Lexend 700, 20u, 0.14em, `--color-gold-light`), the location badge (cream 3u outline pill, lime map pin, 25u capitals), the date (Lexend 500, 20u, cream 80%) and **View Certificate** (lime primary `PixelButton`, size `md`, document-badge icon and ↗ arrow, ≥44px).
- **Gold tokens** (`styles/tokens.css`, used only here): `gold #fdc82d`, `gold-light #ffe27a`, `gold-shade #d4901a`, `gold-deep #8b5a0e`, `gold-ink #2b1a04`, `gold-border #f6e7a4`; plus `cloud` and `cloud-shade`. No neon glows and no continuous animation: the sparkles and rays are static.
- **Responsive:** from lg (1024px) two columns in the reference proportions, scaled by `--u` (checked 1024, 1280, 1440, 1512, 1672, 1920). Below lg the trophy leads the card at full width (never cropped), then the information stacks centred (ribbon ≥340px wide where there is room, event ≥22px, other text ≥14px). The card is at most 640px wide on tablets, full width on phones, and grows with its content; nothing is squeezed into one screen below lg.
- **Environment:** `LandscapeFooter` (default framing) runs along the bottom, dissolving at its top into the shared sky and, since M7, at its bottom too (`fadeBottom`) into the Achievements→Contact `SectionSeam` (the only change M7 made to Achievements). Experience's lantern scene and wide landscape dissolve at their bottoms into the Experience→Achievements `SectionSeam`.
- **Measured:** `tests/e2e/achievements.spec.ts` (copy, one entry, track-specific wording, trophy loading, certificate link, new tab, byte-identical PNG, redirect, nav, layouts at 1920–1024, 768 and phones, gold tokens, axe) and the Experience→Achievements seam in `transition.spec.ts`.

**Contact `#contact` (M7, implemented against the Contact mockup, `public/images/contact/contact-portal.png`)**

- **Content:** CONTENT.md (Contact). Eyebrow, heading, supporting line, three cards, two actions; no form, no phone number.
- **Heading group (centred):** eyebrow CONTACT in `lime-bright` (Lexend 700, 19u, 0.3em) between two small lime pixel squares; "Let's Build Together" (`PixelHeading` size `feature`, 44u, mixed case, green extrusion, as every section heading); the supporting line (Lexend 500, 26u, cream, balanced wrap); the **lime divider** (`ContactDivider`): a pixel dot, a 3u line, a small outlined diamond, a Lucide pickaxe (40u, the builder's tool for "Let's Build"), then the same mirrored, 352u wide.
- **Cards** (`ContactCard`, each one link, in a `<ul>`): 572u wide (≥ 400px from lg), ~90u tall, 10u apart. Fill `--color-contact-card` (#0c3b6f), a 2.5u `--color-contact-line` (#8cc5f4) outline, 14u radius, soft ink shadow. Inside: the icon (Lucide `Mail`, react-icons `FaGithub` / `FaLinkedin`, 50u, cream, in a 64u column), a 3u × 52u vertical rule in the line colour, then the title (Lexend 600, 24u) over the detail (Lexend 400, 21u, cream 88%; the email may wrap anywhere). Hover: fill `--color-contact-card-hover`, outline brightens to the frame line, lifts 2px; focus: the global 3px lime ring, keeping the card's rounding.
- **Actions** (under the cards, 24u gap): **Send Me an Email ↗** (lime primary `PixelButton` `md`) and **Back to Top ↑** (secondary `PixelButton` `md`), one row from `sm` sharing the cards' width (1.5 : 1 when there is spare room), each full width and stacked below `sm`.
- **Portal scene** (`ContactScene`, decorative): the derived `contact-portal-scene.png` (ASSETS.md). Its sky is transparent; its crop edges dissolve (canopy top 18%, cliff bottom 14%, right end 16%, intersected), so it never reads as a panel and the tree trunk meets the frame's left edge.
- **Desktop (lg, 1024px+):** the heading group on top; the scene bottom-left at 770u wide (its canopy reaches up beside the heading, as in the mockup); the cards and actions on the right, centred vertically in the space left, ending 246u inside the frame from xl (right-aligned at the frame padding at 1024–1279, so they clear the portal). Contact plus the footer fill exactly one viewport below the header, down to the frame's rounded bottom.
- **Tablet portrait and phones:** heading group, cards (up to 560px, full width on phones), actions, then the scene in flow at full width (≤ 600px), tucked 12vw (≤ 56px) up under the actions. Nothing is forced into one screen.
- **Environment:** the shared `LandscapeFooter`, **mirrored** (Achievements above uses the default framing), runs along the bottom and on under the footer (`underFooter`) to the frame bottom; its top dissolves into the sky. Below lg it is scaled ×1.7 from its bottom edge, so its forest rises behind the cliff's dissolve instead of leaving a hazy strip. The canopy fades in at the top, so the Achievements→Contact seam has no edge.

**Site footer (M7)**

- Two centred lines: **Designed & Built by Aryan Singh** (Lexend 600, 25u, with a small original lime pixel grass tuft each side from `sm`) and **Build. Break. Debug. Ship. Repeat.** (Lexend 500, 20u). Cream, a soft ink text shadow. No links, no frame or band of its own.
- Exactly `--footer-h` tall (14u + 1.2 × 25u + 6u + 1.2 × 20u + 26u ≈ 100u at the reference; px floors on phones).
- It sits in Contact's landscape. A soft, edgeless shade pool behind the text (a radial gradient of `scene-top`, 94% at the centre, 90% to 62% of its radius, 0 at its rim, wider than a phone's frame) keeps cream ≥ 4.5:1 over the brightest grass (measured with the text hidden; worst pixel ≥ 8.8:1 at every tested size). On phones the pool visibly darkens the bottom of the landscape; that is the trade-off for AA contrast.
- On other routes (the 404 page) it sits on the plain sky.

## 7. Content density

- At most one `h1` and about 60 words of prose per scene above the fold.
- Prefer lists, tags and tiles over paragraphs. Every scene has one clear primary action.

## 8. Motion

| Effect                                             | Technique                                              | Reduced motion    |
| -------------------------------------------------- | ------------------------------------------------------ | ----------------- |
| Castle island / small islands idle float           | Needs isolated island layers (not available; see §8c)  | —                 |
| Cloud drift                                        | CSS keyframes (transform only)                         | Static            |
| Waterfall shimmer                                  | CSS `steps()` sprite or background-position            | Static frame      |
| Cherry petals                                      | CSS keyframes on 4–6 small sprites                     | Hidden            |
| Button press and hover (**M8.2, built**)           | CSS transitions, `--ix-*` tokens (§8b)                 | Colour only       |
| Scroll reveals and Home entrance (**M8.1, built**) | CSS transitions/keyframes + one IntersectionObserver   | None, all visible |
| Pointer parallax on Home art                       | Motion (`useReducedMotion`), desktop fine pointer only | Disabled          |

Animate only `transform` and `opacity`. Never loop motion on text. Nothing flashes more than 3 times per second. No scroll-jacking. A global `prefers-reduced-motion` rule shortens every animation and transition to 0.01ms. Milestones: **M8.1** entrances (done), **M8.2** hover and microinteractions, **M8.3** ambient/environmental effects (clouds, waterfall shimmer, petals, portal energy, lanterns).

### 8a. Scroll reveals (M8.1, 29 Nov 2026)

**System.** One inline bootstrap script in `<head>` (`lib/reveal.ts`, no client component, no Motion) switches reveals on with `<html data-reveal="on">` before the first paint, **only** when IntersectionObserver exists and the visitor has not asked for reduced motion. One IntersectionObserver (`rootMargin: 0 0 -6% 0`) marks each `[data-reveal]` element `data-revealed` the first time it enters the viewport; CSS (`app/globals.css`, "Reveal") does the motion. Everything is progressive: without JS, without IntersectionObserver or under reduced motion nothing is ever hidden.

**Tokens** (`styles/tokens.css`):

| Token                     | Value                            | Use                                        |
| ------------------------- | -------------------------------- | ------------------------------------------ |
| `--reveal-duration`       | 640ms                            | Every scroll reveal                        |
| `--reveal-ease`           | `cubic-bezier(0.22, 1, 0.36, 1)` | Ease-out: quick start, long soft landing   |
| `--reveal-distance`       | 24px                             | `up`, `left`, `right`                      |
| `--reveal-distance-sm`    | 16px                             | `up-sm` (tiles, tags, details) and Home    |
| `--reveal-scale`          | 0.96                             | `scale` (the trophy), from its bottom edge |
| `--reveal-stagger`        | 90ms (default)                   | Order within a batch                       |
| `--reveal-intro-duration` | 480ms                            | Home's load sequence                       |
| `--reveal-intro-stagger`  | 70ms                             | Home: 7 steps, done in 900ms               |

**Variants** (`data-reveal`): `up` (fade + 24px rise), `up-sm` (16px), `left` / `right` (24px sideways), `fade`, `scale` (0.96 → 1). The final state is always the element's own styles: reveal targets never carry a `transform` of their own, so nothing moves from its approved place and there is no layout shift (CLS measured at 0).

**Stagger by batch, not by index.** Elements of one `data-reveal-group` that enter in the same observer callback are numbered in document order (`data-reveal-step` 0–9) and delayed `step × group stagger`; an element entering alone has no delay. So the three desktop project cards come in 150ms apart, while on phones each stacked card simply reveals as it arrives. Group staggers: tiles 55ms, cards 150ms (0 below md), tags 70ms (+220ms base, after the card), contact cards 110ms, achievement details +160ms base.

**Per section.**

| Section      | Entrance                                                                                                                                                                                |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home         | CSS load sequence (no observer, no hydration wait): eyebrow, name, role, divider, tagline, CTAs, socials, 70ms apart, 16px rise, done in 900ms. Scene art and header never animate.     |
| About        | Cabin from the left, text column from the right, signature fades in (90ms apart); TECH STACK heading rises; the ten tiles rise 16px, 55ms apart, into their unchanged staggered places. |
| Projects     | Heading group rises; the three cards rise 24px, 150ms apart on desktop, independently on phones. Equal heights, buttons and dialogs untouched.                                          |
| Experience   | Heading group, then the internship card (with View Certificate); the five tags rise 70ms apart after the card. Logo and scene untouched.                                                |
| Achievements | Heading group, then the card; the trophy scales 0.96 → 1 from its base; ribbon and details follow (+160ms). No celebration effects.                                                     |
| Contact      | Heading group; the three cards 110ms apart, then the actions; the portal fades in.                                                                                                      |
| Footer       | Fades in.                                                                                                                                                                               |

**Rules (reveals).** Plays once per page load (scrolling back never re-animates or re-hides). Elements already above the viewport (direct `/#…` loads) are shown at once. Keyboard focus inside a not-yet-revealed element reveals it instantly (JS `focusin` plus a CSS `:focus-within` fallback), so focus never sits on invisible content. Printing reveals everything. Controls are never disabled or delayed (opacity only; they are hit-testable throughout). A 3s safety timer turns reveals off if the observer were never set up. The sticky header, environmental art, landscapes and seams are never animated.

### 8b. Microinteractions (M8.2, 29 Nov 2026)

**System** (`app/globals.css`, "Interactions"; tokens in `styles/tokens.css`). Pure CSS, no dependency, no JS.

| Token               | Value                            | Use                                                |
| ------------------- | -------------------------------- | -------------------------------------------------- |
| `--ix-press`        | 120ms                            | Button press                                       |
| `--ix-hover`        | 180ms                            | Hover and focus feedback                           |
| `--ix-nav`          | 200ms                            | Navigation underline                               |
| `--ix-dialog`       | 220ms                            | Project dialog open/close                          |
| `--ix-ease`         | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Ease-out (the curve of the old `--ease-press`)     |
| `--ix-lift`         | 2px                              | Pixel buttons, contact cards                       |
| `--ix-press-depth`  | 2px                              | Pixel buttons, pressed (below their resting place) |
| `--ix-lift-card`    | 4px                              | Project cards                                      |
| `--ix-lift-tile`    | 5px                              | Tech tiles                                         |
| `--ix-nudge`        | 3px                              | Directional arrows                                 |
| `--ix-zoom`         | 1.03                             | Project illustrations, inside their frame          |
| `--ix-dialog-scale` | 0.97                             | Dialog start/end scale                             |

**Principles.**

- **A separate layer from the reveals.** Interactions move inner elements (the button's notched block, the card, the tile body, the illustration) with the individual `translate` / `scale` properties; M8.1 reveals use `transform` on the wrappers (card slots, tile `<li>`s, contact `<li>`s, CTA rows). They compose and never overwrite each other.
- **Hover only with a real hover pointer** (`@media (hover: hover) and (pointer: fine)`), hover colours included, so touch devices never keep a sticky hover after a tap (the old ungated `:hover` fills did, e.g. on the mobile menu's close button).
- **Keyboard focus** gets the colour/border feedback of hover (lighter button fill, contact-card border) without movement; the global 3px lime focus ring is unchanged.
- **Reduced motion:** no lift, press movement, arrow nudge, zoom or dialog scale; colour, border, underline and focus feedback remain.
- **At rest nothing changes:** settled screenshots are identical to M8.1 apart from the removed sticky hover.
- No continuous motion, bounce, rotation, flashing or sound; no permanent `will-change`.

**Per component.**

| Component                                                                     | Hover (fine pointer)                                                                                                                                              | Press / focus                                                                                                                                                       |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pixel buttons (every `PixelButton`, social tiles, menu buttons, dialog Close) | Block lifts 2px; fill brightens (`lime-hover` / `panel-hover`); a trailing arrow leans its way (→ 3px right, ↗ 2.1px up-right, ↑ 3px up). Pixel corners unchanged | Press: the block sinks 2px below rest and its bottom bevel flattens 3px → 1px. Focus: lighter fill and the lime ring. The link (which carries the ring) never moves |
| Let's Build while Contact is current                                          | No lift (it stays drawn pressed in)                                                                                                                               | As above                                                                                                                                                            |
| Navigation                                                                    | A cream preview bar grows to 75% under the link                                                                                                                   | Becoming active: the lime bar grows from the centre to full width (200ms)                                                                                           |
| Tech tiles (informational)                                                    | Body rises 5px, art brightens 8% with a longer shadow, logo scales 1.08                                                                                           | Not focusable, no link, no pointer cursor                                                                                                                           |
| Project cards                                                                 | Card lifts 4px, border tints toward lime, deeper shadow; illustration zooms 1.03 inside its clipped frame                                                         | `:focus-within` tints the border (no movement). Sizes and neighbours unchanged                                                                                      |
| Project dialog                                                                | Opens with a fade and settle from 0.97 (220ms) and a backdrop fade; closes in reverse, kept in the top layer only for the fade                                    | Native Escape, focus containment, backdrop click and focus return unchanged                                                                                         |
| Experience tags (informational)                                               | Faint cream tint only                                                                                                                                             | Not focusable, no pointer cursor                                                                                                                                    |
| Achievement card                                                              | The golden line warms to `gold-light`                                                                                                                             | —                                                                                                                                                                   |
| Contact cards                                                                 | Border brightens to the frame line, lighter fill, 2px lift, icon nudges up and scales 1.08                                                                        | Focus: the same border and fill, no movement                                                                                                                        |

### 8c. Ambient environment (M8.3, 29 Nov 2026)

**System.** Decorative layers over the paintings (`components/scene/SceneAmbient.tsx`), driven by one table of **artwork-relative** coordinates measured on the production assets (`components/scene/ambientScenes.ts`: grid overlays plus pixel classification of the water, the portal's purple and the lights). Each layer is exactly its painting's box with `container-type: size`, so positions are percentages of the painting and travel is in `cqw`/`cqh`: effects stay on their objects at every size. Home's desktop painting is width-fitted to the window (cover on 16:9 and wider, centred; contain on taller windows, bottom-anchored), so its layer is drawn as that box (`.ambient--home-art`). CSS keyframes animate opacity and transform only; no canvas, WebGL or library.

**Run rules** (`lib/ambient.ts`, inline in `<head>`): layers are displayed only with `<html data-ambient="on">` (never without JS or under reduced motion) and not while the visitor has paused motion; each layer runs only while near the viewport (`data-ambient-active`, one IntersectionObserver) and everything freezes while the tab is hidden. Paused or reduced, the layers do not exist: the page is the approved static artwork (tested pixel-for-pixel).

**Tokens** (`styles/tokens.css`): `--ambient-flicker` 3.8s, `--ambient-breathe` 4.6s, `--ambient-stream` 1.6s, `--ambient-fall` 13s, `--ambient-rise` 6.5s, `--ambient-swirl` 26s, `--ambient-twinkle` 7s (lit ~1s of it), `--ambient-sweep` 9s (moving ~2s of it); glow opacity 0.45–0.85, particles 0.85; colours `--color-ambient-*` sampled from the paintings.

| Section      | Effect (implemented)                                                                                                                                                                                                               | Elements (desktop / phone) |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| Home         | Falling light dashes inside both painted waterfalls (clipped to each fall, faded at both ends); cherry petals drifting down from the canopy and swaying                                                                            | 7 / 5                      |
| About        | Warm, irregular flicker in the three lit windows and both wall lanterns of the cabin                                                                                                                                               | 5                          |
| Projects     | KAVACH: the cyan shield breathes; DigiVault: doorway and lanterns flicker; PaySetu: the shopfront panes flicker. Inside each illustration; they zoom with it on hover                                                              | 1 + 3 + 3                  |
| Experience   | The hanging lantern's warm halo flickers; a few embers rise from it                                                                                                                                                                | 4 / 3                      |
| Achievements | An occasional soft glint across the trophy cup (masked by the art's own alpha, feathered); three pixel sparkles twinkle now and then; the ribbon's crown glows softly                                                              | 5                          |
| Contact      | **The portal lives:** a slow purple swirl inside the opening only (feathered, low strength, the painted spiral stays crisp), a gentle halo, the frame lanterns' flicker and rising violet sparks within and just around the portal | 12 / 8                     |

At most ~17 loops run at once on desktop (10 on phones), since only on-screen layers run. Measured (headless Chromium, production build): idle on the portal 60 fps on desktop and on a Pixel 7 with 4× CPU throttling; full-page scroll on a phone at 4× throttling 60 fps with and without ambient; desktop synthetic scroll average frame 19.7 ms with ambient vs 17.9 ms paused (long frames within noise). No layout shift, no overflow.

**Pause motion** (WCAG 2.2.2): `MotionToggle`, a square secondary pixel button (Pause / Play icon, named "Pause motion" / "Resume motion") before Let's Build in the header from `sm`, and a labelled button under Let's Build in the mobile menu. It removes every ambient layer and remembers the choice (localStorage, applied before paint). It is not a navigation link, it does not affect entrances or hover feedback, and it is hidden under reduced motion (nothing to pause).

**Omitted, with reasons** (see ASSETS.md "Ambient layers" for what would enable them):

- Drifting clouds on Home: the sky already has painted clouds; new ones would duplicate them and cross the quiet text zone.
- Floating-island bob, castle or character motion: painted into the composite; moving them needs isolated layers and a painting without them.
- Atmospheric motes on Home: tried in planning, left out for restraint (the hero already has petals and water movement).
- Any whole-painting movement, parallax or pointer tracking: excluded by design.

## 9. Responsive breakpoints

Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. Metrics are `max(floor, ref × --u)` with `--u = min(100vw / 1672, 100dvh / 941)`. There is **no cap**: above 1672 everything keeps scaling with the window, in step with the scene art (the old vw clamps froze at 1672px and left the hero undersized on large monitors). Below 16:9 `--u` is width-limited. Px floors keep phones and tablets readable.

Spare-height tokens (`styles/tokens.css`): `--u-slack` = `100dvh − 941u`, the height left over when the window is taller than 16:9 (0 otherwise); `--u-lag` = `min(--u-slack × 0.4, 50u)`. The Home scene and hero use them wherever the desktop scene shows (`scene:`: 1280px+, tablet landscape; §6 Home). `--text-display` and `--u-text` switch to width-based values on the portrait layout.

## 10. Imagery

See [ASSETS.md](ASSETS.md) for the layer plan. Text is never baked into images, and the reference screenshot is never used as a background.

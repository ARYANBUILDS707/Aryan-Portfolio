# Design System — ARYAN.DEV

> **Status:** v1.0. Home, header and shared system are derived from the approved reference [`references/home-desktop.png`](references/home-desktop.png) (1672×941). Other pages still follow the written brief until their references arrive. Items marked **[verify]** await a reference.

## 0. Reference analysis — `home-desktop.png`

**Image:** 1672×941 px PNG (≈16:9), a single desktop viewport. All "ref px" values below are measured at that size. Implementation scales them fluidly with `clamp(min, ref/16.72 vw, ref)`, so the layout matches the reference exactly at 1672px wide and scales down proportionally.

### Visual hierarchy (eye path)

1. **Name** "ARYAN SINGH": 2-line, 87px pixel type, cream with ink outline and green extrusion. The heaviest element on the page.
2. **Castle island + sun** (centre-right): the brightest area and the focal point of the art.
3. **Character + dog on the grass cliff** (right): directs the gaze back toward the castle.
4. **Lime CTAs** (Let's Build, View Resume): the only saturated yellow-green in the UI.
5. Eyebrow, role, tagline, then the secondary button, socials and nav.

### Layout measurements (ref px, 1672×941)

| Element                | Position / size                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------ |
| Outer gutter           | 29 left/right/bottom, 20 top; brighter blue (`#0261BE`) than the frame interior      |
| Frame                  | 3px `#9BEFFF` line with a soft cyan glow; corner radius ≈44                          |
| Header                 | Brand at x=92 (61 inside frame); Let's Build box 1367–1585 × 48–109 (218×61)         |
| Brand                  | Bracket icon 60×44; 18 gap; wordmark ≈217 wide (9 glyphs ≈24–26px pixel font)        |
| Header divider         | 1px cream ≈40% opacity, ≈30 tall, 50 after the wordmark                              |
| Nav (5 items in ref)   | Text ≈22px semibold, centred between divider and CTA (centre x≈903); gaps ≈72        |
| Active nav             | Lime text + 4px lime bar, ≈13px wider than the label each side, ≈10px below the text |
| Hero column            | x=160 (129 inside frame), ≈500 wide                                                  |
| Eyebrow "HELLO, I'M"   | Top y≈168, 26px bold, tracking ≈0.3em                                                |
| Name                   | Lines at y 215–300 and 315–405 (cap ≈85 incl. outline), ≈440 wide                    |
| Role                   | y≈437–458, 27–28px bold, tracking ≈0.28em, 160→655                                   |
| Ornament divider       | y≈492; two 2px cream lines with a pixel four-petal ornament (≈26px) centred          |
| Tagline                | y≈525–583, ≈29px regular, line-height ≈1.22, breaks after "things"                   |
| CTAs                   | y 622–692 (70 tall); View Resume 298 wide, Explore My World 345 wide, 30 gap         |
| Social tiles           | y 717–777; 64×64, 15 gap                                                             |
| Castle island          | ≈715–1215 × 235–700, waterfalls falling to ≈700; sun disc centre ≈(985, 300), r≈150  |
| Character + dog        | ≈1150–1600 × 380–690, seated on the grass cliff                                      |
| Grass cliff + flowers  | ≈900–1640 × 640–912 (bleeds out of the frame bottom-right)                           |
| Cherry tree            | Canopy ≈1205–1640 × 120–300; trunk at the right frame edge                           |
| Small floating islands | Left ≈675–785 × 295–410; right ≈1165–1255 × 225–310                                  |
| Mountains + forest     | Along the bottom-left, ≈30–900 × 780–912                                             |

## 1. Direction

A premium, cinematic, Minecraft-_inspired_ voxel world that is also a clean, professional portfolio. The world sets the mood and the content stays readable. The left ~40% of each scene is kept calm, solid blue sky for text; the art lives on the right and bleeds into the frame edges.

**It is:** cinematic voxel artwork, royal-to-ocean blue skies, cream pixel lettering with ink outline and green block extrusion, lime pixel-cut buttons, dark outlined secondary buttons, a glowing rounded frame, and floating islands, waterfalls, clouds and mountains.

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

| Token                    | Hex       | Measured from                                      |
| ------------------------ | --------- | -------------------------------------------------- |
| `--color-lime`           | `#B7F35C` | Lime button fills                                  |
| `--color-lime-bright`    | `#CFF56A` | Active nav text and underline; also the focus ring |
| `--color-lime-highlight` | `#E4FB87` | 1–2px top bevel on lime buttons                    |
| `--color-lime-shade`     | `#3F7F1A` | 3px bottom bevel on lime buttons                   |
| `--color-ink`            | `#0A1A1F` | All outlines; text on lime                         |
| `--color-extrude`        | `#1E4816` | Green extrusion on pixel type                      |
| `--color-panel`          | `#0B2D5C` | Secondary button and social tile fill              |
| `--color-scene-top`      | `#013469` | Frame interior, top                                |
| `--color-scene-mid`      | `#014B92` | Frame interior, middle                             |
| `--color-scene-low`      | `#015CAF` | Frame interior, lower                              |
| `--color-scene-glow`     | `#0A6FC4` | Bloom behind the sun                               |
| `--color-gutter`         | `#0261BE` | Outside the frame                                  |
| `--color-frame-line`     | `#9BEFFF` | Frame border and glow                              |

> **Conflict raised:** the brief specifies lime `#A8E17C`, but the approved reference renders a brighter, more saturated `#B7F35C`. Following the precedence rule (reference first), `--color-lime` uses the measured value, and the brief's value is kept as `--color-lime-soft`. The brief's blues are kept as semantic tokens. The scene gradient uses the measured (more saturated) blues. **Confirm or override.**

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

The frame interior is a vertical gradient `scene-top → scene-mid (48%) → scene-low`, plus a radial `scene-glow` bloom at 59% / 32% (where the sun sits). The gutter outside the frame is a brighter blue gradient (`#01407F → gutter → #0157A6`), as in the reference. Production artwork sits on top of this gradient (see ASSETS.md).

## 3. Typography

| Role                              | Font                                  | Why                                                                                                                                                                                                                 |
| --------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name, page headings, wordmark     | **Press Start 2P** (SIL OFL 1.1), 400 | Closest licensed match: heavy 1/8-em strokes, stepped "A"/"R" tops, near-square cells, tight letter gaps. Compared side by side with Silkscreen, Pixelify Sans, Tiny5, Jersey 10, Workbench, Bytesized and Micro 5. |
| Nav, buttons, eyebrow, role, body | **Lexend** (SIL OFL 1.1), variable    | Matches the reference's geometric sans: double-storey "a", single-storey "g", round "o", wide semibold. Compared with Outfit, Poppins, Plus Jakarta Sans, Nunito, Manrope, Figtree and Sora.                        |

Both load through `next/font/google` (self-hosted at build, `display: swap`), in [`lib/fonts.ts`](../lib/fonts.ts). The Minecraft font is never used.

### Type specs (ref px at 1672 → fluid)

| Use              | Font / weight  | Size (ref)                                                | Tracking | Notes                                                  |
| ---------------- | -------------- | --------------------------------------------------------- | -------- | ------------------------------------------------------ |
| Name (`display`) | Press Start 2P | `clamp(34px, 5.2vw, 87px)`, lh 1.12                       | 0        | Uppercase, `.text-pixel-3d`                            |
| Page heading     | Press Start 2P | `clamp(28px, 3.6vw, 60px)`                                | 0        | `.text-pixel-3d`                                       |
| Wordmark         | Press Start 2P | `clamp(15px, 1.56vw, 26px)`                               | 0        | The "." gets −0.3em side margins so it reads ARYAN.DEV |
| Eyebrow          | Lexend 700     | `clamp(15px, 1.55vw, 26px)`                               | 0.3em    | Uppercase                                              |
| Role             | Lexend 700     | `clamp(14px, 1.62vw, 27px)`                               | 0.28em   | Uppercase, one line                                    |
| Tagline          | Lexend 400     | `clamp(18px, 1.75vw, 29px)`, lh 1.22                      | 0        | Max 13.6em, so it breaks after "things"                |
| Nav              | Lexend 600     | `clamp(15px, 1.26vw, 21px)`                               | 0        | 21px instead of the ref's 22px to fit six items        |
| Buttons          | Lexend 600     | md `clamp(15px,1.32vw,22px)`, lg `clamp(16px,1.4vw,23px)` | 0        |                                                        |

### Dimensional pixel type (`.text-pixel-3d`)

The reference lettering has four layers, measured at the 87px name:

1. A **cream fill** (`#FCF0C8`).
2. A **2px ink outline** (`#0A1A1F`), which is 0.025em.
3. A **green extrusion down and to the right**, about 11–13px deep. That's 0.125em, exactly one glyph pixel of Press Start 2P (8 units per em). Its colour is a flat `#1E4816`.
4. A **thin ink outline around the extrusion**.

It's implemented with a stacked `text-shadow` in **em units**, so it scales with any font size:

- 8 shadows at ±0.025em draw the outline.
- 10 shadows stepping from (0.0125em, 0.0125em) to (0.125em, 0.125em) draw a solid extrusion.
- 4 ink shadows at about 0.14–0.15em close the extrusion's far edge.

The approach is static, has no blur, needs no images, works in every browser and keeps the text selectable. Headings get `padding: 0 0.15em 0.15em 0` so the extrusion isn't clipped.

## 4. Shape language

- **Viewport frame:** `.site-frame`. A 3px `frame-line` border with radius `clamp(18px, 2.65vw, 44px)` and a glow made of three box-shadows (1px ring, 18px outer, 14px inset). Gutter: `clamp(8px,1.75vw,29px)` at the sides and bottom, `clamp(8px,1.2vw,20px)` at the top.
- **Pixel-cut boxes:** `.pixel-box`. Every corner is cut as a **3-step staircase** using `clip-path`, with step size `--notch` (2px, or 3px from xl up). The element paints the ink outline. `::before` paints the fill inset by 2px with the same notch, plus the bevels.
  - **Primary** (`.pixel-box--primary`): lime fill, `lime-highlight` 2px top bevel, `lime-shade` 3px bottom bevel, ink label.
  - **Secondary** (`.pixel-box--secondary`): ink outline, then a 2px cream inner line, then `panel` fill, with a cream label.
- **Press:** `.pixel-press` sinks 2px on `:active`. Because `clip-path` also clips outlines, the focusable `<a>`/`<button>` is the unclipped wrapper and carries the focus ring. The clipped `.pixel-box` sits inside it.
- **Focus:** a 3px `lime-bright` outline with a 3px offset on every interactive element.
- **Hover:** lime fill lightens to `#C6F977` and the panel to `#12407A`. Nav text turns lime with a 50% cream underline preview.

## 5. Components (implemented in M1)

| Component      | File                                                                    | Notes                                                                                     |
| -------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `SiteFrame`    | [components/layout/SiteFrame.tsx](../components/layout/SiteFrame.tsx)   | Gutter, glowing rounded frame, scene gradient                                             |
| `SiteHeader`   | [components/layout/SiteHeader.tsx](../components/layout/SiteHeader.tsx) | Brand, divider, centred nav (xl+), Let's Build (sm+), menu button (<xl)                   |
| `NavLinks`     | [components/layout/NavLinks.tsx](../components/layout/NavLinks.tsx)     | `aria-current="page"`, lime underline (bar) or left rail (stack)                          |
| `MobileMenu`   | [components/layout/MobileMenu.tsx](../components/layout/MobileMenu.tsx) | Native modal `<dialog>`: focus contained, Esc closes, focus returns, closes on navigation |
| `SkipLink`     | [components/layout/SkipLink.tsx](../components/layout/SkipLink.tsx)     | First tab stop, targets `#main`                                                           |
| `BrandMark`    | [components/ui/BrandMark.tsx](../components/ui/BrandMark.tsx)           | Pixel `</>` SVG (16×12 grid) and Press Start 2P wordmark                                  |
| `PixelButton`  | [components/ui/PixelButton.tsx](../components/ui/PixelButton.tsx)       | `primary`/`secondary`, `md`/`lg`, icons, internal (`next/link`) or external               |
| `PixelHeading` | [components/ui/PixelHeading.tsx](../components/ui/PixelHeading.tsx)     | `display`/`page`/`section` sizes, `.text-pixel-3d`                                        |
| `PixelDivider` | [components/ui/PixelDivider.tsx](../components/ui/PixelDivider.tsx)     | Cream lines and a pixel four-petal ornament (11×11 grid)                                  |
| `SocialLinks`  | [components/ui/SocialLinks.tsx](../components/ui/SocialLinks.tsx)       | 64px secondary tiles: GitHub, LinkedIn (react-icons/fa6), Email (Lucide `Mail`)           |
| `PageStub`     | [components/layout/PageStub.tsx](../components/layout/PageStub.tsx)     | Temporary heading-only body so every nav link resolves                                    |

Icons in buttons (Lucide): `FileText` + `ArrowUpRight` (View Resume), `Gamepad2` + `ArrowRight` (Explore My World), `ArrowRight` (Let's Build).

**Still to build:** `SceneLayer`, `InventoryTile`, `ProjectCard`, `TimelineEntry`, `AchievementBadge` and `PortalScene`, each in its own milestone. There's also a footer: the reference shows none on Home, so the decision is deferred to the other page references **[verify]**.

## 6. Page layouts

### Header (all pages)

- **≥1280 (xl):** brand, then a divider, then six links centred in the remaining space, then Let's Build. Achievements is accommodated by shrinking the nav text from 22px to 21px and the gaps from 72px to 44px at the reference width. At 1280 there's still room around each item.
- **640–1279:** brand + Let's Build + menu button.
- **<640:** brand + menu button. Let's Build moves inside the menu.
- The header is static (not sticky) and sits inside the frame, as in the reference.

### Home `/`

- **Desktop:** the text column on the left, using the measurements in §0. The art occupies the right ~60% (castle island centre-right, character and dog on the grass cliff at the right, cherry tree in the top-right corner, mountains and forest along the bottom). The art never sits behind the text column.
- **Tablet (768–1279):** text column on the left at about 55%. The art is scaled and anchored to the bottom-right. The castle island moves up and right, and the cherry tree is cropped.
- **Mobile (<768):** the text column comes first and fills the width. The scene follows below it as a portrait composition (castle island above, character on the cliff below), using the mobile background in ASSETS.md. Clouds are reduced to two.
- **M1 status:** the text column is implemented (it validates the typography and components against the reference). The **scene is not implemented** until production artwork exists (M2). **View Resume** is hidden until the PDF exists (FR-HOME-2).

### About, Projects, Experience, Achievements, Contact

Unchanged from the brief **[verify against their references]**:

- **About:** "A Curious Builder", a short intro, the signature line, and scattered inventory tiles (a grid on mobile).
- **Projects:** three independent vertical cards. Detail routes are deferred.
- **Experience:** a timeline / quest log.
- **Achievements:** the single featured 1st Place.
- **Contact:** "Let's Build Together", three link buttons and a portal scene. No form.

In M1 each of these is a heading-only stub.

## 7. Content density

- At most one `h1` and about 60 words of prose per scene above the fold.
- Prefer lists, tags and tiles over paragraphs. Every scene has one clear primary action.

## 8. Motion

| Effect                                                 | Technique                                              | Reduced motion |
| ------------------------------------------------------ | ------------------------------------------------------ | -------------- |
| Castle island / small islands idle float (4–8px, 5–8s) | CSS keyframes, staggered phases                        | Static         |
| Cloud drift                                            | CSS keyframes (transform only)                         | Static         |
| Waterfall shimmer                                      | CSS `steps()` sprite or background-position            | Static frame   |
| Cherry petals                                          | CSS keyframes on 4–6 small sprites                     | Hidden         |
| Button press and hover                                 | CSS transitions (120ms)                                | Instant        |
| Page entrance (stagger)                                | CSS `@starting-style` first; Motion only if needed     | No movement    |
| Pointer parallax on Home art                           | Motion (`useReducedMotion`), desktop fine pointer only | Disabled       |

Animate only `transform` and `opacity`. Never loop motion on text. Nothing flashes more than 3 times per second. No scroll-jacking. A global `prefers-reduced-motion` rule shortens every animation and transition to 0.01ms.

## 9. Responsive breakpoints

Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. Metrics scale fluidly and cap at the reference width (1672). Above 1672 the frame keeps growing, but type and components stay at their reference size.

## 10. Imagery

See [ASSETS.md](ASSETS.md) for the layer plan. Text is never baked into images, and the reference screenshot is never used as a background.

# Asset Inventory — ARYAN.DEV

> **Status (M7, 28 Nov 2026):** every section has its artwork (Contact: §Contact below). The rest of this note is the M2 history. The approved Home reference is [`references/home-desktop.png`](references/home-desktop.png) (canonical; a pixel-identical re-export was removed). Page references for About, Projects, Experience and Achievements arrived on 27 Nov 2026; the Contact mockup arrived on 28 Nov 2026 as `public/images/contact/contact-portal.png` (no separate `docs/references/06-contact.png` exists). **Desktop artwork delivered and integrated:** `public/images/home/home-scene.png`, **1672×941** (the spec below asks for 3840×2160; higher resolution is deferred, see §2a). **Portrait artwork delivered and integrated** (27 Nov 2026): `public/images/home/home-scene-mobile.png`, **1007×1562** (the spec asked for 1290×2000; used at its native size, not upscaled). No tablet artwork is needed: tablets reuse these two files (§2a). The resume PDF is in place and published. The internship certificate (`public/certificates/dhyana-certificate.pdf`, 2 pages, PDF 1.7, 664 KB, unmodified) is published with Aryan's approval (28 Nov 2026). The asset folders are ready (`public/images/home/`, `public/images/shared/`, `public/resume/`). Home follows the **full-scene illustration** approach approved for M2 (§2a).

## 1. Production rules

1. **Original or licensed only.** No Minecraft/Mojang textures, skins, logos, fonts or screenshots. The style is "inspired by", not copied.
2. **Full-scene illustration + ambient layers.** Each scene is one cohesive, full-screen painting containing every principal element (on Home, that includes the castle, the character and the dog), so lighting and composition match the reference exactly. Only ambient effects (moving clouds, small floating islands, petals, shimmer) are separate transparent layers. **An element supplied as a layer must not also be painted into the scene.** No UI mockup or reference screenshot is ever used as a background.
3. **No text in images.** All names, headings and labels are HTML.
4. **Two art classes:**
   - **Illustration (cinematic voxel/painterly):** high-res. Deliver a **PNG master** (or lossless WebP). `next/image` serves AVIF/WebP automatically. Size = largest display size ×2.
   - **Sprite (true pixel art, hard edges):** delivered at native pixel size and scaled with nearest-neighbour by **integer multiples** only, rendered with `image-rendering: pixelated`. Use PNG-8/PNG-24 with alpha.
5. **Transparency:** layers that overlap other layers must have a clean alpha (no halos, no matte fringing against white). Trim empty margins, but keep 2–4% padding so float animation isn't clipped.
6. **Budget:** after optimisation, keep the hero layers under **350 KB total** on desktop and under **200 KB** on mobile. Other layers should be under 150 KB each.
7. **Naming:** `kebab-case`, `<scene>-<subject>[-variant].png`, stored under `public/images/<scene>/`.
8. **Colour:** match the reference. Sky `#013469 → #014B92 → #015CAF` with a warm sun (`#FEEA9E`). Saturated voxel greens, browns, stone greys, water cyans and cherry pink. The art's sky must blend seamlessly into the CSS scene gradient (DESIGN.md §2).
9. **Calm text zone:** on Home, the left 42% of the painting must stay visually quiet (plain sky). The only exceptions are the low mountains and forest along the bottom edge and a few distant clouds. The **CTA band** must also stay clear further to the right (see §2a).

## 2. Required assets

### Brand and app icons

| File                  | Path                      | Size (px)        | Format  | Alpha              | Notes                                                                | Status               |
| --------------------- | ------------------------- | ---------------- | ------- | ------------------ | -------------------------------------------------------------------- | -------------------- |
| Brand bracket icon    | inline SVG in `BrandMark` | 24-unit grid     | SVG     | yes                | A lime pixel `</>` bracket. Can be authored in code.                 | Can be built in code |
| `icon.png`            | `app/`                    | 512×512          | PNG     | yes                | Favicon/app icon from the bracket mark                               | Missing              |
| `apple-icon.png`      | `app/`                    | 180×180          | PNG     | no (solid navy bg) | iOS home screen                                                      | Missing              |
| `favicon.ico`         | `app/`                    | 32/48 multi-size | ICO     | yes                | Legacy                                                               | Missing              |
| `opengraph-image.png` | `app/`                    | 1200×630         | PNG/JPG | no                 | Social share card. Text may be included **here only** (it's not UI). | Missing              |

### Shared scenery (`public/images/shared/`)

| File                             | Size (px)                                  | Format | Alpha | Notes                                                                     | Status  |
| -------------------------------- | ------------------------------------------ | ------ | ----- | ------------------------------------------------------------------------- | ------- |
| `cloud-01.png` … `cloud-04.png`  | ~640×260 each                              | PNG    | yes   | Voxel clouds in 4 shape variants for drift layers                         | Missing |
| `mountains-far.png`              | 2880×720                                   | PNG    | yes   | Distant blue-hazed mountain silhouette, tileable horizontally if possible | Missing |
| `mountains-near.png`             | 2880×900                                   | PNG    | yes   | Nearer ridge                                                              | Missing |
| `grass-block.png`                | 256×256 (sprite) or 512×512 (illustration) | PNG    | yes   | Single isometric grass block, reused in About and as decoration           | Missing |
| `island-small-01.png`, `-02.png` | ~600×600                                   | PNG    | yes   | Small floating islands for filler and depth                               | Missing |

### Home (`public/images/home/`)

The full specification is in §2a below.

### About (`public/images/about/`)

| File                    | Size (px)                | Format                                  | Alpha | Notes                                                                                                                                                                                                                                      | Status                |
| ----------------------- | ------------------------ | --------------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| File                    | Size (px)                | Format                                  | Alpha | Notes                                                                                                                                                                                                                                      | Status                |
| ---                     | ---                      | ---                                     | ---   | ---                                                                                                                                                                                                                                        | ---                   |
| `about-cabin.png`       | 1672×941 (16:9), 2.38 MB | PNG                                     | no    | Cabin illustration in the About card. Served by `next/image` (AVIF/WebP), eager with high fetch priority (likely LCP).                                                                                                                     | ✅ Delivered, used    |
| `tech-tile.png`         | 1254×1254, 1.38 MB       | PNG                                     | yes   | **Source, unchanged.** Grass-topped stone tile. Visible art is only x 148–1098, y 117–1109 (≈20% transparent margin each side).                                                                                                            | ✅ Delivered (source) |
| `tech-tile-trimmed.png` | 480×501, 324 KB          | PNG                                     | yes   | **Derivative** used on the page: `tech-tile.png` cropped to its visible bounds plus a 4px margin (x 144, y 113, 959×1001), then resampled to 480 wide (2× the largest display size). Alpha preserved. All ten tiles share it: one request. | ✅ Generated in M3    |
| `logo-playwright.svg`   | 400×400 vector, 5 KB     | SVG                                     | yes   | Official Playwright masks logo, copied unmodified from `playwright-core` (`lib/vite/traceViewer/playwright-logo.svg`, Apache-2.0). Simple Icons has no Playwright icon. Served as-is (Next never optimises SVG).                           | ✅ Added in M3        |
| Other tech logos        | —                        | SVG via `react-icons/si` (Simple Icons) | yes   | TypeScript, React, Next.js, Node.js, PostgreSQL, Prisma, Redis, FastAPI, Tailwind CSS, in brand colours (`--color-tech-*`; Next.js/Prisma in cream, PostgreSQL lifted for contrast on stone)                                               | Available (library)   |

The earlier `about-island.png` / CSS inventory-tile plan is superseded by the M3 reference: tiles use the supplied tile artwork.

### Shared (`public/images/shared/`)

| File                   | Size (px)               | Format | Alpha | Notes                                                                                                                                                                                                                                                                 | Status                      |
| ---------------------- | ----------------------- | ------ | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `landscape-footer.png` | 2172×724 (3:1), 1.88 MB | PNG    | no    | Snowy mountains, forest, pixel clouds and a grassy foreground. Used by the reusable `LandscapeFooter` on inner pages (not Home): full frame width, bottom edge, top 40% faded into the page gradient (its sky starts at `#014ca8`). Lazy-loaded through `next/image`. | ✅ Delivered, used on About |

### Projects (`public/images/projects/`)

| File            | Size (px)                | Format | Alpha | Notes                                                                      | Status                              |
| --------------- | ------------------------ | ------ | ----- | -------------------------------------------------------------------------- | ----------------------------------- |
| `kavach.png`    | 1672×941 (16:9), 2.30 MB | PNG    | no    | Stone fortress with a glowing blue shield and padlock, code banners        | ✅ Delivered, used (card + details) |
| `digivault.png` | 1672×941, 2.35 MB        | PNG    | no    | Stone courthouse with golden scales of justice                             | ✅ Delivered, used                  |
| `paysetu.png`   | 1672×941, 2.18 MB        | PNG    | no    | Merchant shop with a green-striped awning and a receipt with a green check | ✅ Delivered, used                  |

A stray full-page Projects UI mockup (`image.png`) was removed on 27 Nov 2026 at Aryan's request; it was never used. Served through `next/image` (AVIF/WebP, responsive `sizes`): on the cards at 16:9 with `object-fit: cover` (no distortion), in the details dialog at full width. The originals are unchanged. Project screenshots for detail pages remain optional (M7b).

### Experience (`public/images/experience/`) ✅ (M5, 28 Nov 2026)

| File                          | Size (px)          | Format | Alpha | Notes                                                                                                                                  | Status                    |
| ----------------------------- | ------------------ | ------ | ----- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `experience-scene.png`        | 1122×1402, 1.87 MB | PNG    | no    | Avatar on a cliff with lanterns and a waterfall. Opaque, so its top and right edges are faded with CSS masks                           | ✅ Delivered, used        |
| `experience-tile.png`         | 1254×1254, 1.26 MB | PNG    | yes   | Grass block that holds the company logo. Visible art spans about (133,128) to (1118,1125); kept as the source                          | ✅ Delivered, source only |
| `experience-tile-trimmed.png` | 480×485, 295 KB    | PNG    | yes   | Derived from `experience-tile.png`: cropped to the visible art (129,124, 994×1006) and resampled. This is the file used                | ✅ Derived, used          |
| `dhyana-logo.png`             | 200×200, 16 KB     | PNG    | no    | **Original** Dhyana Arc logo supplied by Aryan (white background; the mark spans about 69,55 to 136,137). Kept unaltered as the source | ✅ Delivered, source only |
| `dhyana-logo-transparent.png` | 72×87, alpha       | PNG    | yes   | Derived from `dhyana-logo.png` (28 Nov 2026), not redrawn. This is the file used                                                       | ✅ Derived, used          |
| `logo-the-big-o.svg`          | —                  | —      | —     | Not needed: the leadership role is not shown on the site (CONTENT.md, Experience)                                                      | Dropped                   |

**Logo treatment (refined, 28 Nov 2026).** No transparent version was supplied, so `dhyana-logo-transparent.png` was derived from the original by _colour-to-alpha against white_: each pixel gets the least opacity that reproduces it exactly over white, and its colour is un-blended accordingly. That removes the white background without a hard cut-out edge, keeps the anti-aliasing, and keeps the emblem's own colours, proportions and pale leaf. Near-white noise (< 6/255) is dropped, then the image is cropped to the emblem and the DHYANA wordmark (+2px). Nothing was redrawn or upscaled. On the card the emblem sits straight on the tile's stone face, centred, at 94% of the face height, with **no backing box**. Its navy figure and green wordmark are dark on dark stone, so a soft elliptical cream glow (a radial gradient that fades to nothing, no edge) lights the stone behind it, and a 1px cream drop-shadow lifts its outline. The original `dhyana-logo.png` is kept unaltered and no longer rendered. A higher-resolution original would sharpen the emblem on 2×/3× screens.

### Achievements (`public/images/achievements/`) ✅ (M6, 28 Nov 2026)

| File                     | Size (px)        | Format | Alpha | Notes                                                                                                                                                                   | Status                    |
| ------------------------ | ---------------- | ------ | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `trophy.png`             | 1671×941, 2.6 MB | PNG    | no    | **A complete UI mockup** (nav, heading, card, text, button, clouds, trees baked in), not an isolated trophy. Never rendered or used as a background; kept as the source | ✅ Delivered, source only |
| `trophy-scene.png`       | 619×423, 439 KB  | PNG    | yes   | Derived from `trophy.png`: the golden trophy, laurels, stone pedestal and left grass platform only, transparent. Used                                                   | ✅ Derived, used          |
| `trophy-grass-right.png` | 162×98, 25 KB    | PNG    | yes   | Derived from `trophy.png`: the small grass chunk of the card's bottom-right corner. Used from lg                                                                        | ✅ Derived, used          |

**Derivation** (`scripts/extract-trophy-art.mjs`, re-runnable): the mockup's card interior is a dark navy vertical gradient (`#012543` at the top to `#03365e` at the bottom, measured on navy-only pixels). Each pixel gets the least opacity that reproduces it exactly over that gradient (_colour-to-alpha_), so the navy becomes transparent and the golden glow becomes soft translucent gold. Pixels that are only shadowed or slightly lighter navy count as background (one-sided, so the glow stays), tiny disconnected specks are dropped, and the ragged edge of the faint halo is softened. The mockup's cream card border, stepped corners, sparkles, ribbon, crown, text, location badge and button are excluded by crop and erase rectangles, so **no text or UI from the mockup is used**. The card's CSS fill uses the same two gradient stops (`--color-achievement-top`/`-bottom` in `styles/tokens.css`); if they change, re-run the script.

**Original SVG, no assets:** the ribbon, crown, sparkles (`AwardRibbon`) and the pixel clouds (`PixelClouds`) are drawn in code from the gold and cloud tokens. Their text is real HTML.

**Certificate** (`public/certificates/nitk-surathkal.png`): the original supplied image, **2500×1768** PNG (3.3 MB), published byte-identically (SHA-256 `1818a499…f4d8`; the test compares the served bytes with this file). It was supplied as `public/images/achievements/nitk-surathkal.PNG` and moved (not altered) to the path used for the Dhyana certificate; the page links to it and never embeds it.

Limits: the trophy is a 619px-wide extraction from a 1671px mockup (soft, AI-painted pixel art), shown at about 667px at the 1672 reference, so it is slightly soft above 1920px and on 2×/3× screens; a larger trophy render would fix it. The mockup's side trees, cliff and mountains are not extracted (they sit on a sky gradient that cannot be keyed out cleanly); the shared `landscape-footer.png` provides the mountains, forest and terrain instead.

### Contact (`public/images/contact/`) ✅ (M7, 28 Nov 2026)

| File                       | Size (px)        | Format | Alpha | Notes                                                                                                                                                                                                                                               | Status                    |
| -------------------------- | ---------------- | ------ | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `contact-portal.png`       | 1672×941, 2.2 MB | PNG    | no    | **A complete Contact UI mockup** (header, heading, subtitle, divider, cards, buttons and footer text baked in), not isolated portal art. It is the Contact visual reference. Never rendered or used as a background; kept unaltered as the source   | ✅ Delivered, source only |
| `contact-portal-scene.png` | 770×753, 1.1 MB  | PNG    | yes   | Derived from `contact-portal.png`: the stone portal with purple energy, lanterns, vines and the `</>` sign, steps, chest, flowers, the grassy cliff and the tree at the left edge, with a transparent sky. Served by `next/image` (AVIF/WebP), lazy | ✅ Derived, used          |

**Derivation** (`scripts/extract-contact-portal.mjs`, re-runnable). Crop x 10–779, y 86–838 of the mockup: inside its frame line, below its header bar and above its footer text. Erase zones remove the heading and subtitle (x ≥ 390 above the portal), the lime divider, and the mockup's background right of the portal (cloud, snowy mountain, far forest), which the shared landscape replaces. The mockup's sky is a lighter blue than the page sky, so it is removed with a **binary sky matte**, not colour-to-alpha (colour-to-alpha would make the grey stone itself partly transparent against blue). Sky, haze and cloud = bright, blue-dominant pixels with green ≥ red; the portal's purple-lit stone has more red than green, so it is never matched. The matte is flood-filled from the crop's sky only (enclosed blue details stay), small floating islands and tiny holes are cleaned up, and the edge is feathered by one pixel and defringed against the local sky colour, so there is no light-blue halo. **No UI or text from the mockup is used.**

**On the page** (`ContactScene`): the crop's remaining straight edges dissolve with CSS masks (canopy top over 18%, cliff bottom over 14% into the landscape, the cliff's right end over the last 16%). Desktop: bottom-left, 770u wide. Below lg: in flow under the cards, full frame width, at most 600px.

Limits: the scene is a 770px extraction from a 1672px AI-painted mockup, shown at about 770px at the 1672 reference and 885px at 1920, so it is slightly soft above 1920px and on 2×/3× screens; a larger render of the same scene would sharpen it. The portal energy is static (no glow animation): motion is M8.

### Documents

| File   | Path                                   | Format                         | Status                                               |
| ------ | -------------------------------------- | ------------------------------ | ---------------------------------------------------- |
| Resume | `public/resume/aryan-singh-resume.pdf` | PDF, < 500 KB, text-selectable | ✅ Present (37 KB), publication approved 27 Nov 2026 |

### Reference mockups (not shipped)

| File                                                                                            | Path                     | Format  | Status                    |
| ----------------------------------------------------------------------------------------------- | ------------------------ | ------- | ------------------------- |
| `home-desktop.png` (1672×941)                                                                   | `docs/references/`       | PNG     | ✅ Received (26 Nov 2026) |
| `02-about.png`, `03-projects.png`, `04-experience.png`, `05-achievements.png` (≈1672×941)       | `docs/references/`       | PNG     | ✅ Received (27 Nov 2026) |
| Contact desktop (the mockup is `public/images/contact/contact-portal.png`; no `06-contact.png`) | `public/images/contact/` | PNG     | ✅ Received (28 Nov 2026) |
| Mobile references for any page                                                                  | `docs/references/`       | PNG/JPG | **Missing**               |

## 2a. Home scene: full-scene illustration (approved approach for M2)

### Required

| File                    | Canvas (px)                                                  | Aspect | Format (master)      | Alpha  | Contents                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------- | ------------------------------------------------------------ | ------ | -------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `home-scene.png`        | **3840×2160**                                                | 16:9   | PNG or lossless WebP | **no** | The complete desktop environment: blue sky gradient, sun with glow, **castle island with both waterfalls**, **the original developer character (blue `</>` hoodie, seen from behind, seated) and the white dog**, foreground grass cliff with flowers, cherry-blossom tree (canopy top-right, trunk at the right edge), and distant mountains and forest along the bottom.                        |
| `home-scene-mobile.png` | **1290×2000** (delivered: **1007×1562**, ≈9:14, 2.08 MB PNG) | ≈9:14  | PNG or lossless WebP | **no** | Portrait recomposition of the same world for phones, shown **below** the hero text: castle island with waterfalls in the upper half, character and dog on the grass cliff in the lower half, a cherry branch entering top-right. The top 12% fades into plain sky (`#014B92`) so it joins the text area. The character can't be repositioned from the desktop painting, so this file is required. |

### Recommended / optional

| File                                      | Canvas (px)        | Format     | Alpha | Contents                                                                         | Motion                                     |
| ----------------------------------------- | ------------------ | ---------- | ----- | -------------------------------------------------------------------------------- | ------------------------------------------ |
| `home-scene-tablet.png`                   | 2048×1536 (4:3)    | PNG / WebP | no    | _Optional._ Only needed if cropping `home-scene.png` doesn't hold up at 768–1279 | None                                       |
| `home-cloud-01.png` … `home-cloud-04.png` | ≈600×200 each      | PNG        | yes   | Voxel clouds in 4 shapes, which drift across the sky                             | Drift (transform only)                     |
| `home-island-small-left.png`              | ≈420×440           | PNG        | yes   | Small grass island with a tree (ref ≈675–785 × 295–410)                          | Float 4–6px                                |
| `home-island-small-right.png`             | ≈360×340           | PNG        | yes   | Small grass island with a tree (ref ≈1165–1255 × 225–310)                        | Float, offset phase                        |
| `home-petal-01.png` … `home-petal-04.png` | 48×48 each         | PNG        | yes   | Cherry petals                                                                    | Fall + rotate; hidden under reduced motion |
| `home-waterfall-shimmer.png`              | 8 frames × 128×640 | PNG sprite | yes   | Highlight strip aligned to the painted waterfalls                                | `steps(8)` shimmer                         |

Every optional layer is **progressive enhancement**. The page must look finished with `home-scene.png` alone, and with all motion disabled.

### Composition rules (desktop, measured on 3840×2160)

| Zone                    | Canvas region                                           | Rule                                                                                                                                                                                                                                                                                           |
| ----------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Quiet text zone**     | x 0–1613 (left 42%), y 0–1790                           | Plain sky only: no castle, character, tree or bright detail. Distant mountains and forest may rise to y≈1790 (bottom 17%).                                                                                                                                                                     |
| **CTA band**            | y 1430–1790 (66–83%), x 0–2070 (54%)                    | Must stay clear. With both buttons, the CTA row ends at ≈49% of the width. Waterfalls must stay right of x≈2070.                                                                                                                                                                               |
| **Sun**                 | centre ≈(2260, 690), radius ≈345                        | The warm light source; brightest area of the painting                                                                                                                                                                                                                                          |
| **Castle + waterfalls** | ≈x 1640–2790, y 540–1610 (waterfalls continue to ≈2000) | Focal point                                                                                                                                                                                                                                                                                    |
| **Character + dog**     | ≈x 2640–3670, y 870–1590                                | Seated on the cliff, facing the castle                                                                                                                                                                                                                                                         |
| **Cherry tree**         | canopy ≈x 2770–3840, y 275–690; trunk at the right edge | May bleed off the right edge                                                                                                                                                                                                                                                                   |
| **Crop-safe area**      | x 1613–3700, y 160–2000                                 | All key subjects sit inside this area. The frame's aspect ratio ranges from about 1.5 to 1.9, so on 16:9 and wider windows the image is drawn with `object-fit: cover` anchored right-centre (top/bottom rows may crop); on taller windows it is width-fitted and bottom-anchored (see below). |

The painting fills the frame interior behind the header. The header area (top ≈12%) must stay calm sky behind the nav and Let's Build.

**Final desktop responsive strategy (M2, 27 Nov 2026; full rules in DESIGN.md §6 Home).** 16:9 and wider: `cover`, right-centre, unchanged. **Taller windows (laptops):** `cover` scaled the painting by height there and cropped its left side, which slid the castle and the small island into the text column. On those windows the painting is now drawn width-fitted (`object-fit: contain`), bottom-anchored, at the same scale as the hero text. The strip left at the top is CSS sky, from `--color-scene-top` to the painting's measured top-edge colour `--color-scene-art-edge`, and the painting's top fades in over up to 48 reference px. For this to stay seamless, **the painting's top ≈5% must remain plain sky**, as it is today: only the cherry canopy touches the top edge, at the far right. 16:9 and wider windows keep the cover rules above.

No separate laptop artwork is needed or planned.

**Portrait scene (phones and tablet portrait, M2, 27 Nov 2026; full rules in DESIGN.md §6 Home).** `home-scene-mobile.png` is shown in flow under the hero at full frame width and its own aspect ratio (no crop, no stretch). Its top ~28% is plain sky (`#003a92` at the top edge, measured), which slides up behind the end of the hero and fades in over the top 16%; for that to stay clean, **keep the top ≈18% plain sky across the full width and the left half plain to ≈28%** in any re-export (the cherry canopy enters on the right from ≈19%). Served by `next/image` as AVIF: 46 KB at 640w, 63 KB at 828w, 81 KB at 1080w (native 1007px, never upscaled); WebP fallback 74–132 KB. Within the ≤180 KB mobile budget. The desktop scene is 43 KB (1080w) / 77 KB (1920w) AVIF.

**Tablets reuse the two paintings** (no dedicated tablet artwork): landscape tablets (1024px+, wider than tall) get the desktop scene with the desktop rules; portrait tablets get the portrait scene. Each device downloads exactly one of the two files.

**Actual resolution, improvement deferred.** The delivered `home-scene.png` is **1672×941** (PNG, ≈16:9), not the 3840×2160 specified above. It is shown 1:1 at 1672px, upscaled ×1.15 at 1920×1080 and ×1.53 at 2560×1440, where it looks slightly soft. Accepted for M2. **Deferred:** a 3840×2160 re-export of the same painting (identical composition, top ≈5% plain sky) can be dropped in later with no code change; track it in M9 QA.

### Delivery

- Drop finished files into `public/images/home/`, named exactly as above.
- Also deliver the layered source file (PSD/KRA) in `docs/artwork-source/` or a shared drive (it is not shipped).
- For each optional layer, give its top-left position on the 3840×2160 canvas, or include it in the layered source so the positions can be read off.
- Format and weight: give us lossless masters. `next/image` serves AVIF/WebP. Target ≤ 300 KB for `home-scene` at 1920w after optimisation, and ≤ 180 KB for `home-scene-mobile`. `home-scene` is the LCP image (loaded with `priority`).
- **Checklist:**
  - No text, UI, buttons or logos.
  - The character and dog are original designs, not Minecraft's "Steve"/"Alex" skins or mobs.
  - Sky colours meet the CSS scene gradient (`#013469 → #014B92 → #015CAF`) at the edges with no seam.
  - Clean alpha edges (no halos) on the transparent layers.
  - No duplicates between the painting and the layers.

## 2b. Ambient layers (M8.3)

The M8.3 effects are built in code over the existing paintings (no new artwork, nothing regenerated or overwritten). These effects were **not** implemented because they need separate layers that do not exist yet:

| Effect                     | Asset needed                                                                                                      | Format                         |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Drifting Home clouds       | `home-cloud-01.png` … `-04.png` (≈600×200) **and** a `home-scene.png` re-export with the painted clouds removed   | PNG, transparent, no halo      |
| Bobbing floating islands   | `home-island-small-left.png`, `home-island-small-right.png` (positions in §2a) **and** a painting without them    | PNG, transparent, 2–4% padding |
| A truly animated waterfall | `home-waterfall-shimmer.png`, 8-frame sprite aligned to the painted falls (the current effect is a light overlay) | PNG sprite                     |
| Portal energy frames       | Optional `contact-portal-energy.png` (transparent, the opening only), if a hand-animated loop is wanted           | PNG / sprite                   |

Until then, nothing is moved that is painted into a composite.

## 3. Summary of gaps

- **M2 (Home scene):** `home-scene.png` ✅ delivered (1672×941; 3840×2160 re-export deferred). `home-scene-mobile.png` ✅ delivered (1007×1562; a 1290×2000 re-export would sharpen 430px phones at 3× and tablet portrait, deferred with the desktop re-export). No tablet artwork needed. The ambient layers are optional. The resume PDF is delivered and **View Resume** is live.
- **Still needed:** mobile references if they exist (none so far). Optional sharper re-exports: Home scenes (M9), the trophy and the portal scene.
- **About:** ✅ complete (cabin, tile, shared landscape).
- **Projects:** ✅ complete (three illustrations; the shared landscape, mirrored).
- **Experience, Achievements, Contact:** ✅ complete (M5–M7). Contact's portal is derived from its mockup; the shared landscape (mirrored) runs under the footer.
- **Shared:** app icons (`icon.png`, `apple-icon.png`) and the OG image are still missing (M9). The shared clouds, mountains and islands are no longer needed: each scene is a full illustration.
- **Built in code (no artwork needed):** the brand bracket SVG, pixel buttons and tiles, the frame, sky gradients, the Achievements ribbon and clouds, the Contact pickaxe divider and the footer's grass tufts.
- **Kept as unaltered sources, not rendered:** `about/tech-tile.png`, `experience/experience-tile.png`, `experience/dhyana-logo.png`, `achievements/trophy.png`, `contact/contact-portal.png` (the last two are full mockups).

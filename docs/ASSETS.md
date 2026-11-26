# Asset Inventory — ARYAN.DEV

> **Status (M1, 26 Nov 2026):** the approved Home reference is in [`references/home-desktop.png`](references/home-desktop.png). **No production artwork exists yet.** Every item below is **missing** unless marked otherwise. The Home layer plan (§2a) comes from analysing the reference. Other scenes are still based on the brief until their references arrive.

## 1. Production rules

1. **Original or licensed only.** No Minecraft/Mojang textures, skins, logos, fonts or screenshots. The style is "inspired by", not copied.
2. **Cohesive background + animated layers.** Each scene is one cohesive painted background (everything static, with consistent lighting) plus separate transparent layers for anything that moves or must reposition between breakpoints. The reference screenshot itself is never used.
3. **No text in images.** All names, headings and labels are HTML.
4. **Two art classes:**
   - **Illustration (cinematic voxel/painterly):** high-res. Deliver a **PNG master** (or lossless WebP). `next/image` serves AVIF/WebP automatically. Size = largest display size ×2.
   - **Sprite (true pixel art, hard edges):** delivered at native pixel size and scaled with nearest-neighbour by **integer multiples** only, rendered with `image-rendering: pixelated`. Use PNG-8/PNG-24 with alpha.
5. **Transparency:** layers that overlap other layers must have a clean alpha (no halos, no matte fringing against white). Trim empty margins, but keep 2–4% padding so float animation isn't clipped.
6. **Budget:** after optimisation, keep the hero layers under **350 KB total** on desktop and under **200 KB** on mobile. Other layers should be under 150 KB each.
7. **Naming:** `kebab-case`, `<scene>-<subject>[-variant].png`, stored under `public/images/<scene>/`.
8. **Colour:** match the reference. Sky `#013469 → #014B92 → #015CAF` with a warm sun (`#FEEA9E`). Saturated voxel greens, browns, stone greys, water cyans and cherry pink. The art's sky must blend seamlessly into the CSS scene gradient (DESIGN.md §2).
9. **Calm text zone:** in the Home background, the left ~42% (x < 700 at 1672 wide) must stay plain sky, apart from the low mountains and forest along the bottom edge (below y≈780).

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

The full layer plan, in back-to-front order, is in §2a below.

### About (`public/images/about/`)

| File                 | Size (px) | Format                   | Alpha | Notes                                                                 | Status              |
| -------------------- | --------- | ------------------------ | ----- | --------------------------------------------------------------------- | ------------------- |
| `about-island.png`   | 1600×1200 | PNG                      | yes   | Grass-block island(s) the inventory tiles appear to scatter around    | Missing             |
| Tech logos           | —         | SVG via `react-icons/si` | yes   | **No artwork needed**, rendered from icon components inside CSS tiles | Available (library) |
| Inventory tile frame | —         | CSS                      | —     | Built with CSS bevels, no image                                       | Built in code       |

### Projects (`public/images/projects/`)

| File                               | Size (px)      | Format   | Alpha         | Notes                                                                                                             | Status             |
| ---------------------------------- | -------------- | -------- | ------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------ |
| `project-kavach.png`               | 1200×900 (4:3) | PNG      | yes preferred | Voxel illustration of the SMS fraud-shield concept (phone and shield, for example). No fake UI numbers or claims. | Missing            |
| `project-digivault.png`            | 1200×900       | PNG      | yes preferred | Voxel vault or chain-of-blocks motif                                                                              | Missing            |
| `project-paysetu.png`              | 1200×900       | PNG      | yes preferred | Voxel bridge, ledger or document motif ("Setu" means bridge)                                                      | Missing            |
| Project screenshots (detail pages) | 1600×1000      | PNG/WebP | no            | _Optional:_ real screenshots only, with synthetic data                                                            | Missing (optional) |

### Experience (`public/images/experience/`)

| File                   | Size (px) | Format  | Alpha | Notes                                                                          | Status             |
| ---------------------- | --------- | ------- | ----- | ------------------------------------------------------------------------------ | ------------------ |
| `experience-scene.png` | 1600×1200 | PNG     | yes   | A workshop or crafting island (crafting table, tools) to decorate the timeline | Missing            |
| `logo-dhyana-arc.svg`  | vector    | SVG/PNG | yes   | _Optional, needs permission_                                                   | Missing (optional) |
| `logo-the-big-o.svg`   | vector    | SVG/PNG | yes   | _Optional, needs permission_                                                   | Missing (optional) |

### Achievements (`public/images/achievements/`)

| File                     | Size (px) | Format | Alpha | Notes                                                                     | Status   |
| ------------------------ | --------- | ------ | ----- | ------------------------------------------------------------------------- | -------- |
| `achievement-trophy.png` | 900×900   | PNG    | yes   | A voxel trophy or podium with "1" block. No event logos unless permitted. | Missing  |
| `achievement-island.png` | 1600×1000 | PNG    | yes   | _Optional:_ the island the trophy stands on                               | Optional |

### Contact (`public/images/contact/`)

| File                    | Size (px) | Format | Alpha | Notes                                                                                                                           | Status   |
| ----------------------- | --------- | ------ | ----- | ------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `contact-portal.png`    | 1600×1800 | PNG    | yes   | An original glowing portal frame on an island. The glow is added with CSS on top, so keep the inner portal area flat or simple. | Missing  |
| `contact-particles.png` | 256×256   | PNG    | yes   | _Optional:_ a particle sprite. Can be done with CSS instead                                                                     | Optional |

### Documents

| File   | Path                                   | Format                         | Status                             |
| ------ | -------------------------------------- | ------------------------------ | ---------------------------------- |
| Resume | `public/resume/aryan-singh-resume.pdf` | PDF, < 500 KB, text-selectable | **Missing (blocks "View Resume")** |

### Reference mockups (not shipped)

| File                                                            | Path               | Format  | Status                    |
| --------------------------------------------------------------- | ------------------ | ------- | ------------------------- |
| `home-desktop.png` (1672×941)                                   | `docs/references/` | PNG     | ✅ Received (26 Nov 2026) |
| Home mobile; About, Projects, Experience, Achievements, Contact | `docs/references/` | PNG/JPG | **Missing**               |

## 2a. Home scene layer plan (from the reference)

Reference positions are given in ref px on the 1672×941 image. Masters are delivered at **about 2.3× the reference** (sized for 1920–2560 wide displays at 2×), so `next/image` can serve AVIF/WebP at every breakpoint.

| # (back→front) | File                          | Master size (px)   | Format          | Alpha  | Ref position (x × y)       | Contents / notes                                                                                                                                                                                                                                                                                | Animated?                  |
| -------------- | ----------------------------- | ------------------ | --------------- | ------ | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| 1              | `home-background.png`         | 3840×2160          | PNG → AVIF/WebP | **no** | full frame                 | **Cohesive** static painting: sky gradient, sun disc and glow (centre ≈985,300, r≈150), distant mountains and forest along the bottom, grass cliff with flowers (bottom-right), cherry tree trunk and canopy (top-right). Left 42% calm sky. **No** castle, character, clouds or small islands. | No                         |
| 2              | `home-clouds-far-01…03.png`   | 700×240 each       | PNG             | yes    | various, behind the castle | Soft voxel clouds that pass behind the castle                                                                                                                                                                                                                                                   | Drift                      |
| 3              | `home-castle-island.png`      | 1400×1500          | PNG             | yes    | ≈715–1215 × 235–760        | Floating castle island with lit windows, flags, roots and rock underside, and **two waterfalls** falling off the bottom edge. **LCP candidate.**                                                                                                                                                | Float (6px, 7s)            |
| 4              | `home-waterfall-shimmer.png`  | 8 frames × 128×640 | PNG sprite      | yes    | over the two waterfalls    | _Optional:_ highlight strip for a `steps(8)` shimmer. Can be dropped if the waterfalls read well statically                                                                                                                                                                                     | Shimmer                    |
| 5              | `home-island-small-left.png`  | 420×440            | PNG             | yes    | ≈675–785 × 295–410         | Small grass island with tree                                                                                                                                                                                                                                                                    | Float (offset phase)       |
| 6              | `home-island-small-right.png` | 360×340            | PNG             | yes    | ≈1165–1255 × 225–310       | Small grass island with tree                                                                                                                                                                                                                                                                    | Float (offset phase)       |
| 7              | `home-clouds-near-01…03.png`  | 600×200 each       | PNG             | yes    | foreground left/centre     | Crisp voxel clouds (as at ≈640×190 and ≈640×560 in the reference)                                                                                                                                                                                                                               | Drift                      |
| 8              | `home-character.png`          | 1100×800           | PNG             | yes    | ≈1150–1600 × 380–690       | **Original** blocky developer seen from behind, in a blue hoodie with a `</>` back print, seated, with the white dog beside them. Separate from the background so it stays crisp and can be repositioned on mobile.                                                                             | No (or subtle 2px breathe) |
| 9              | `home-petals.png`             | 6 × 48×48 sprites  | PNG             | yes    | from the cherry canopy     | _Optional:_ falling petal sprites                                                                                                                                                                                                                                                               | Fall + rotate              |
| 10             | `home-background-mobile.png`  | 1290×1800          | PNG → AVIF/WebP | **no** | below the text on mobile   | Portrait recomposition of layer 1: sun, cliff with flowers and the tree cropped for portrait. Top 15% fades into `scene-mid` so it joins the text area. Layers 3, 5, 6 and 8 are reused on top.                                                                                                 | No                         |
| 11             | `home-background-tablet.png`  | 2048×1536          | PNG → AVIF/WebP | **no** | full frame (768–1279)      | _Optional:_ 4:3 recomposition if cropping layer 1 doesn't hold up on tablet                                                                                                                                                                                                                     | No                         |

**Why this split:**

- A single cohesive background gives the painted lighting, colour harmony and terrain continuity that make the reference look premium. Static elements share one light source and never misalign.
- Anything that **moves** is a separate layer: the castle, the small islands, clouds, waterfall shimmer and petals.
- Anything that must **move between breakpoints** is also separate: the castle and the character.
- Total desktop weight target: under 350 KB for layers 1, 3 and 8 after AVIF/WebP.

**Export checklist for the artist:**

- No text, UI, buttons or logos in any layer.
- The character and dog are original designs. They must not reproduce Minecraft's "Steve", "Alex" or other game skins or mobs.
- Clean alpha edges (no white halos) on layers 2–9.
- The background's left calm zone is plain sky only.
- The sky colours match the CSS gradient at the frame edges, so the art can bleed past the frame without a seam.
- Deliver PSD or Krita source files alongside the PNG masters.

## 3. Summary of gaps

- **M1 (layout shell):** unblocked. The Home reference has been received, and M1 needs no artwork.
- **Blocking for M2 (Home scene):** layers 1, 3, 5, 6, 7 and 8 of §2a (layers 2, 4, 9 and 11 are optional), plus the mobile background (10) and the resume PDF.
- **Still needed:** reference mockups for About, Projects, Experience, Achievements and Contact, plus mobile references if available.
- **Blocking per page:** About (about island, grass block), Projects (3 illustrations), Experience (scene), Achievements (trophy), Contact (portal).
- **Shared:** clouds, mountains, app icons, OG image.
- **Can be built in code (no artwork needed):** the brand bracket SVG, inventory tile frames, sky gradients, portal glow, buttons and frames.

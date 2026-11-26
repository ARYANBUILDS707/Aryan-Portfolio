# Asset Inventory — ARYAN.DEV

> **Status at inspection (26 Nov 2026): no artwork exists in the repository, and no reference mockups were found in `docs/references/`.** Every item below is **missing** unless marked otherwise.

## 1. Production rules

1. **Original or licensed only.** No Minecraft/Mojang textures, skins, logos, fonts or screenshots. The style is "inspired by", not copied.
2. **Layers, not composites.** Each scene is delivered as separate transparent layers (sky is CSS where possible), so it can be recomposed per breakpoint and animated per layer.
3. **No text in images.** All names, headings and labels are HTML.
4. **Two art classes:**
   - **Illustration (cinematic voxel/painterly):** high-res. Deliver a **PNG master** (or lossless WebP). `next/image` serves AVIF/WebP automatically. Size = largest display size ×2.
   - **Sprite (true pixel art, hard edges):** delivered at native pixel size and scaled with nearest-neighbour by **integer multiples** only, rendered with `image-rendering: pixelated`. Use PNG-8/PNG-24 with alpha.
5. **Transparency:** layers that overlap other layers must have a clean alpha (no halos, no matte fringing against white). Trim empty margins, but keep 2–4% padding so float animation isn't clipped.
6. **Budget:** after optimisation, keep the hero layers under **350 KB total** on desktop and under **200 KB** on mobile. Other layers should be under 150 KB each.
7. **Naming:** `kebab-case`, `<scene>-<subject>[-variant].png`, stored under `public/images/<scene>/`.
8. **Colour:** art should sit within the palette (primary `#134080`, secondary `#216C9C`, navy `#102A45`, cream `#FFF5CE`, lime `#A8E17C`, sky `#C7E6FF`), plus natural greens, stone greys and water cyans.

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

| File                        | Size (px)              | Format | Alpha | Notes                                                                                                                               | Status             |
| --------------------------- | ---------------------- | ------ | ----- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `home-castle-island.png`    | 1800×1800              | PNG    | yes   | Hero floating island with a castle, waterfall and roots/rock underside. **LCP candidate.**                                          | Missing            |
| `home-waterfall-sprite.png` | e.g. 8 frames × 96×480 | PNG    | yes   | _Optional:_ animated waterfall strip (CSS `steps()`). If not provided, the waterfall is part of the island and static               | Missing (optional) |
| `home-avatar.png`           | 1000×1400              | PNG    | yes   | Original Minecraft-inspired developer avatar (blocky character with laptop or hoodie, for example). Must be an **original** design. | Missing            |
| `home-avatar-mobile.png`    | 600×840                | PNG    | yes   | _Optional:_ a simplified crop if the full avatar doesn't read well at small sizes                                                   | Optional           |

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

| File                                                                                                            | Path               | Format  | Status                                  |
| --------------------------------------------------------------------------------------------------------------- | ------------------ | ------- | --------------------------------------- |
| One mockup per page (Home, About, Projects, Experience, Achievements, Contact), desktop and mobile if available | `docs/references/` | PNG/JPG | **Missing: the visual source of truth** |

## 3. Summary of gaps

- **Blocking for M1 (layout shell):** reference mockups.
- **Blocking per page:** Home (castle island, avatar, resume PDF), About (about island, grass block), Projects (3 illustrations), Experience (scene), Achievements (trophy), Contact (portal).
- **Shared:** clouds, mountains, app icons, OG image.
- **Can be built in code (no artwork needed):** the brand bracket SVG, inventory tile frames, sky gradients, portal glow, buttons and frames.

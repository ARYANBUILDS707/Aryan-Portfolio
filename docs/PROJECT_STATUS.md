# Project status — ARYAN.DEV

Read this first to recover context (for example after a cleared conversation), then [CLAUDE.md](../CLAUDE.md) and the doc for your task. Last updated **29 Nov 2026**, at the end of M8.3.

## Current milestone

**M8.3 — Minecraft environmental animations: implemented, awaiting Aryan's review.** M0–M8.2 are committed (M8.1 + M8.2 as `f2db5f4`); M8.3 is uncommitted. Aryan performs all Git operations personally (never stage, commit, push, merge, reset, stash, switch branches or discard changes).

| Milestone                      | State                                            |
| ------------------------------ | ------------------------------------------------ |
| M-1, M0, M1                    | ✅ Done, committed                               |
| M2 Home, M3 About, M4 Projects | ✅ Done, committed                               |
| M5 Experience                  | ✅ Done, committed (17f7bf6)                     |
| M6 Achievements                | ✅ Done, committed (80c7ed0)                     |
| M7 Contact + footer + nav      | ✅ Done, committed (cf1ee9c)                     |
| M7b Project detail routes      | ⏸ Deferred (only if content outgrows the dialog) |
| M8.1 Entrance animations       | ✅ Done, committed (f2db5f4)                     |
| M8.2 Microinteractions         | ✅ Done, committed (f2db5f4)                     |
| M8.3 Environmental animation   | 🟡 Implemented, uncommitted, awaiting review     |
| M9 QA                          | Not started                                      |
| M10 Launch                     | Not started (needs the production domain)        |

Repository: `aryan-portfolio/`, remote `https://github.com/ARYANBUILDS707/Aryan-Portfolio.git`, branch `dev`.

## Completed sections (one continuous page, `/`)

1. **Home** `#home`: ARYAN SINGH, Full-Stack Developer, desktop and portrait scenes, View Resume (PDF), Explore My World, GitHub/LinkedIn/email tiles.
2. **About & Tech Stack** `#about`: "A Curious Builder", approved intro, cabin, signature, ten staggered tech tiles.
3. **Projects** `#projects`: KAVACH 2.0, DigiVault (team repository), PaySetu; GitHub links and on-page details dialogs.
4. **Experience** `#experience`: only the Dhyana Arc Creation LLP internship (Jul 2026 – Sep 2026), five tags, original logo, View Certificate (PDF).
5. **Achievements** `#achievements`: only 1st Place, Web3 & Privacy **Track**, Build for Billions Hackathon, NITK Surathkal, 26–27 September 2026 (never an overall win), View Certificate (PNG).
6. **Contact** `#contact`: CONTACT, "Let's Build Together", supporting line, three card links (email, GitHub, LinkedIn), Send Me an Email, Back to Top, the portal scene.
7. **Site footer**: "Designed & Built by Aryan Singh" / "Build. Break. Debug. Ship. Repeat.", in Contact's landscape.

Old routes `/about`, `/projects`, `/experience`, `/achievements`, `/contact` redirect (308) to their anchors.

## Approved design decisions

- Press Start 2P headings (cream, ink outline, green extrusion); Lexend body; lime `#B7F35C` primary; blue sky; thin 2px `#92E9FD` rounded frame; pixel-cut buttons; original Minecraft-_inspired_ voxel art (never Mojang assets, never a full mockup as a background).
- **One continuous page**: one sticky header, one frame, transparent sections over one fixed-span sky (`--sky-span`), a `SectionSeam` between every two sections, decorative art dissolving with `.env-fade` (never fading to a colour), no scroll snapping. Adding a section must not change the ones above.
- **Navigation (M7)**: five section links (Home … Achievements). **No Contact nav link.** Let's Build → `/#contact` is Contact's only header link and shows its active state (pressed in, underlined, `aria-current`).
- Content only from [CONTENT.md](CONTENT.md); tokens only in `styles/tokens.css`; copy only in `content/`.
- **Motion (M8.1)**: subtle scroll-triggered entrances (opacity + 16–24px or 0.96 → 1 scale, ease-out 640ms, played once), Home's text in a 900ms CSS load sequence; never on art, seams or the header; off under reduced motion and without JS. Spec: [DESIGN.md](DESIGN.md) §8a.
- **Microinteractions (M8.2)**: subtle hover/press/focus feedback (buttons lift 2px and press 2px with a flatter bevel, arrows lean, project cards lift 4px with a contained 1.03 zoom, contact cards lift with border emphasis, nav underline grows in, tiles and tags informational), `--ix-*` tokens; hover only with a fine pointer; no movement under reduced motion. Spec: [DESIGN.md](DESIGN.md) §8b.
- **Ambient environment (M8.3)**: subtle loops aligned to the paintings (waterfall highlights and petals, warm window/lantern light, KAVACH shield, trophy glint and sparkles, the living portal), artwork-relative coordinates, only on-screen layers run, frozen in hidden tabs; a Pause motion control (header / mobile menu) removes them and is remembered; nothing under reduced motion. Spec: [DESIGN.md](DESIGN.md) §8c. Effects needing isolated layers (clouds, islands, sprite water) are listed in [ASSETS.md](ASSETS.md) §2b.
- Exclusions: education, fourth-place awards, the Social Media Head / THE BIG O role, invented numbers, KAVACH accuracy claims, the PaySetu live demo, contact forms, phone numbers.

## Architecture summary

Next.js 16.4.6 App Router (static), React 19.3, TypeScript strict, Tailwind 4.3 (Turbopack loader), Motion (unused so far), Lucide + react-icons, Playwright + axe. Details: [ARCHITECTURE.md](ARCHITECTURE.md).

- `app/layout.tsx`: `SiteFrame` > sticky `SiteHeader` (with `HeaderCta`, `MobileMenu`) > `<main>` > `SiteFooter`; `SectionNavigation` (smooth section links, focus, history) and `ActiveSectionProvider` (IntersectionObserver at 40%).
- `app/page.tsx`: six `PortfolioSection` blocks with five `SectionSeam`s.
- `components/sections/<section>/`, `components/ui/` (PixelButton, PixelHeading, PixelDivider, LandscapeFooter, SocialLinks, BrandMark).
- Scroll reveals: inline `<head>` bootstrap `lib/reveal.ts` (one IntersectionObserver, no client component, Motion unused) + CSS in `app/globals.css` "Reveal" + `--reveal-*` tokens; markup opts in with `data-reveal`, `data-reveal-group`, `data-intro`.
- Microinteractions: pure CSS layer "Interactions" in `app/globals.css` + `--ix-*` tokens; `translate`/`scale` on inner elements (reveals keep `transform` on wrappers); dialog via `@starting-style` + `allow-discrete`.
- Ambient: `components/scene/SceneAmbient.tsx` + `ambientScenes.ts` (measured coordinates), inline bootstrap `lib/ambient.ts`, `MotionToggle` client leaf, CSS "Ambient" + `--ambient-*` tokens.
- Artwork derived from mockups by re-runnable scripts: `scripts/extract-trophy-art.mjs`, `scripts/extract-contact-portal.mjs`.

## Latest test results

`npm run verify` on 29 Nov 2026 (end of M8.3), all steps green:

| Step             | Result                                          |
| ---------------- | ----------------------------------------------- |
| Prettier         | All matched files use Prettier code style       |
| ESLint           | No problems                                     |
| TypeScript       | `next typegen && tsc --noEmit` clean            |
| Production build | Compiled; `/` and `/_not-found` static          |
| Playwright       | **329 passed, 129 skipped, 0 failed** (5.7 min) |

Per spec (passed / skipped): ambient 27/7, interactions 20/20, reveal 29/3, contact 47/11, achievements 28/8, experience 27/7, projects 31/7, about 25/13, home 23/17, layout 13/5, scroll 19/1, transition 32/30, scaffold 8/0. Skips are by design: desktop-only tests skip in the mobile project and the reverse. History: 202/82 before M7, 253/99 after M7, 282/102 after M8.1, 302/122 after M8.2. Feature specs run with motion paused (`tests/e2e/motion-paused.json`, as a visitor who chose Pause motion); `ambient.spec.ts` runs with motion on. Earlier in M8.3 all 302 feature tests also passed with ambient running. Layout and click tests measure the final layout (`tests/e2e/helpers.ts` `finalLayout`); `reveal.spec.ts` covers the animated path.

Screenshots for review: `docs/screenshots/m8-3-environment/` (live ambient states, pause control, paused = static), `docs/screenshots/m8-2-interactions/` (rest/hover/press/focus/dialog states), `docs/screenshots/m8-1-reveal/` (settled state; 47 of 49 shared views pixel-identical to M7) and `docs/screenshots/m7-contact/` (nine sizes, 1920×1080 to 360×800: Home, Contact section, Achievements→Contact seam, page end, full page, mobile menu).

## Remaining limitations

- Footer readability over the grass relies on a soft shade pool; on phones it visibly darkens the bottom of the landscape (AA contrast is measured and held at ≥ 8.8:1 worst pixel).
- Artwork resolution: the Home scenes (1672 px desktop, 1007 px portrait), the trophy (619 px) and the portal scene (770 px) are slightly soft above 1920 px and on 2×/3× screens; higher-resolution renders would fix it with no code change.
- The supplied Contact "portal" file is a full UI mockup, not isolated art; the portal is a derived crop. A dedicated `docs/references/06-contact.png` was never added.
- Rare intermittent: `scroll.spec.ts` "browser back and forward" timed out once (About not settled within 5s after `goForward()`) in a fully parallel run under heavy load. Repeated: 1 failure in 108 runs with reveals on, 0 in 84 with reveals off: too rare to attribute; the test was not loosened. It did not recur in the M8.2 or M8.3 runs. Watch it in M9.
- Entrances need JavaScript: on a very slow device, content below Home stays hidden until the inline script's observer runs (it runs before hydration, at DOMContentLoaded; a 3s safety timer shows everything if it never does).
- Ambient effects are overlays on composite paintings: no painted object moves (clouds, islands, characters need isolated layers, ASSETS.md §2b). Desktop synthetic scrolling costs ~1.75 ms more per frame with ambient on (headless measurement); idle and phone (4× CPU throttle) stay at 60 fps.
- No custom 404 page yet (the default renders inside the layout), no app icons, OG image, sitemap or robots, and only a minimal CSP (all M9).
- Content still awaiting Aryan: role per project and approval of the details-dialog copy (CONTENT.md row 3), PaySetu sign-in fix (row 5), detail-page content (row 6), production domain (row 8).

## Outstanding milestones

- **M9** QA: axe and keyboard on every route and viewport, 200% zoom and 320px reflow, Lighthouse on a preview, Safari/iOS, metadata/OG/sitemap/robots, full CSP, custom 404, app icons, optional art re-exports.
- **M10** Launch on Vercel with the production domain and final content sign-off.
- **M7b** Project detail routes, only if wanted.

## Next steps

1. Aryan reviews M8.3 in a browser (Home waterfalls and petals, the portal, cabin and project lights; Pause motion in the header or menu; a phone; reduced motion), then commits it.
2. Supply any pending content (CONTENT.md missing-content table), and the production domain before M10.
3. Start M9 (QA) only after M8.3 is accepted; supply ambient layers (ASSETS.md §2b) if clouds or floating islands should move.

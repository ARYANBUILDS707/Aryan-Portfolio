# Project status — ARYAN.DEV

Read this first to recover context (for example after a cleared conversation), then [CLAUDE.md](../CLAUDE.md) and the doc for your task. Last updated **28 Nov 2026**, at the end of M7.

## Current milestone

**M7 — Contact, footer and final navigation: implemented, awaiting Aryan's visual review.** M6 was committed by Aryan as `80c7ed0` on 28 Nov 2026; M7 is uncommitted. Aryan performs all Git operations personally (never stage, commit, push, merge, reset, stash, switch branches or discard changes).

| Milestone                      | State                                            |
| ------------------------------ | ------------------------------------------------ |
| M-1, M0, M1                    | ✅ Done, committed                               |
| M2 Home, M3 About, M4 Projects | ✅ Done, committed                               |
| M5 Experience                  | ✅ Done, committed (17f7bf6)                     |
| M6 Achievements                | ✅ Done, committed (80c7ed0)                     |
| M7 Contact + footer + nav      | 🟡 Implemented, uncommitted, awaiting review     |
| M7b Project detail routes      | ⏸ Deferred (only if content outgrows the dialog) |
| M8 Motion polish               | Not started                                      |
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
- Exclusions: education, fourth-place awards, the Social Media Head / THE BIG O role, invented numbers, KAVACH accuracy claims, the PaySetu live demo, contact forms, phone numbers.

## Architecture summary

Next.js 16.4.6 App Router (static), React 19.3, TypeScript strict, Tailwind 4.3 (Turbopack loader), Motion (unused so far), Lucide + react-icons, Playwright + axe. Details: [ARCHITECTURE.md](ARCHITECTURE.md).

- `app/layout.tsx`: `SiteFrame` > sticky `SiteHeader` (with `HeaderCta`, `MobileMenu`) > `<main>` > `SiteFooter`; `SectionNavigation` (smooth section links, focus, history) and `ActiveSectionProvider` (IntersectionObserver at 40%).
- `app/page.tsx`: six `PortfolioSection` blocks with five `SectionSeam`s.
- `components/sections/<section>/`, `components/ui/` (PixelButton, PixelHeading, PixelDivider, LandscapeFooter, SocialLinks, BrandMark).
- Artwork derived from mockups by re-runnable scripts: `scripts/extract-trophy-art.mjs`, `scripts/extract-contact-portal.mjs`.

## Latest test results

`npm run verify` on 28 Nov 2026 (end of M7), all steps green:

| Step             | Result                                         |
| ---------------- | ---------------------------------------------- |
| Prettier         | All matched files use Prettier code style      |
| ESLint           | No problems                                    |
| TypeScript       | `next typegen && tsc --noEmit` clean           |
| Production build | Compiled; `/` and `/_not-found` static         |
| Playwright       | **253 passed, 99 skipped, 0 failed** (1.9 min) |

Per spec (passed / skipped): contact 47/11, achievements 28/8, experience 27/7, projects 31/7, about 25/13, home 23/17, layout 13/5, scroll 19/1, transition 32/30, scaffold 8/0. Skips are by design: desktop-only tests skip in the mobile project and the reverse. Before M7 the suite was 202 passed, 82 skipped.

Screenshots for review: `docs/screenshots/m7-contact/` (nine sizes, 1920×1080 to 360×800: Home, Contact section, Achievements→Contact seam, page end, full page, mobile menu).

## Remaining limitations

- Footer readability over the grass relies on a soft shade pool; on phones it visibly darkens the bottom of the landscape (AA contrast is measured and held at ≥ 8.8:1 worst pixel).
- Artwork resolution: the Home scenes (1672 px desktop, 1007 px portrait), the trophy (619 px) and the portal scene (770 px) are slightly soft above 1920 px and on 2×/3× screens; higher-resolution renders would fix it with no code change.
- The supplied Contact "portal" file is a full UI mockup, not isolated art; the portal is a derived crop. A dedicated `docs/references/06-contact.png` was never added.
- No custom 404 page yet (the default renders inside the layout), no app icons, OG image, sitemap or robots, and only a minimal CSP (all M9).
- Content still awaiting Aryan: role per project and approval of the details-dialog copy (CONTENT.md row 3), PaySetu sign-in fix (row 5), detail-page content (row 6), production domain (row 8).

## Outstanding milestones

- **M8** Motion polish: entrance staggers, optional Home parallax, possibly portal shimmer / lantern flicker; all disabled under reduced motion; within the JS budget.
- **M9** QA: axe and keyboard on every route and viewport, 200% zoom and 320px reflow, Lighthouse on a preview, Safari/iOS, metadata/OG/sitemap/robots, full CSP, custom 404, app icons, optional art re-exports.
- **M10** Launch on Vercel with the production domain and final content sign-off.
- **M7b** Project detail routes, only if wanted.

## Next steps

1. Aryan reviews `docs/screenshots/m7-contact/`, then commits M7.
2. Supply any pending content (CONTENT.md missing-content table), and the production domain before M10.
3. Start M8 only after M7 is accepted.

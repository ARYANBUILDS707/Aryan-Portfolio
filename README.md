# ARYAN.DEV

The personal portfolio of **Aryan Singh, Full-Stack Developer**. It is a premium, Minecraft-inspired voxel world built with Next.js.

> **Status:** M0 (tooling) and M1 (design system and shared layout) are complete. M2 (Home) is in progress: the hero text column and **View Resume** are live, and the Home scene artwork is still to be delivered. The other five pages are heading-only stubs. See [docs/ROADMAP.md](docs/ROADMAP.md).

## Stack

Next.js (App Router) · TypeScript (strict) · Tailwind CSS v4 · Motion for React · Lucide React · React Icons · Playwright · Vercel

The site is frontend-only and statically generated. There is no backend, database, authentication or contact form.

## Documentation

| Doc                                          | Purpose                                                |
| -------------------------------------------- | ------------------------------------------------------ |
| [CLAUDE.md](CLAUDE.md)                       | Permanent project rules. Read first.                   |
| [docs/DESIGN.md](docs/DESIGN.md)             | Visual system and page layouts                         |
| [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) | Functional, non-functional and testing requirements    |
| [docs/CONTENT.md](docs/CONTENT.md)           | Approved copy and links, plus the missing-content list |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Folder structure, decisions, dependencies              |
| [docs/ASSETS.md](docs/ASSETS.md)             | Artwork inventory and export specs                     |
| [docs/ROADMAP.md](docs/ROADMAP.md)           | Milestones and acceptance criteria                     |
| [docs/references/](docs/references/)         | Approved visual mockups                                |

## Prerequisites

- Node.js 20.9 or later (developed on Node 24) and npm
- Playwright browser: `npx playwright install chromium` (first run only)

## Getting started

```bash
npm install
npm run dev            # http://localhost:3000
```

| Script                            | What it does                                                                                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                     | Start the dev server                                                                                                                          |
| `npm run build`                   | Production build (static)                                                                                                                     |
| `npm run start`                   | Serve the production build                                                                                                                    |
| `npm run lint`                    | ESLint                                                                                                                                        |
| `npm run typecheck`               | `tsc --noEmit`                                                                                                                                |
| `npm run format` / `format:check` | Prettier                                                                                                                                      |
| `npm run test:e2e`                | Playwright: builds, starts on port 3100, runs Chromium desktop and mobile with axe                                                            |
| `npm run verify`                  | `format:check`, `lint`, `typecheck`, `build` and `test:e2e`, in order                                                                         |
| `npm run screenshots`             | Production build, then review screenshots at 1672/1440/1280/1024/390 into `docs/screenshots/latest/` (`SHOT_LABEL=name` to change the folder) |

## Development workflow

1. Pick the next milestone in [docs/ROADMAP.md](docs/ROADMAP.md).
2. Change copy only in `content/`, and only to match [docs/CONTENT.md](docs/CONTENT.md).
3. Use design tokens from `styles/tokens.css`. Do not use raw hex values in components.
4. Add artwork to `public/images/<scene>/` following [docs/ASSETS.md](docs/ASSETS.md).
5. Before you finish, run `npm run verify`. Every step must pass.

## Deployment

Vercel, using the Next.js framework preset. No environment variables are needed. Preview deployments come from branches, and production deploys from `main`.

## Content and artwork

All information on the site is real and approved by Aryan. Artwork is original and Minecraft-_inspired_. The site uses no Mojang or Microsoft assets, and it is not affiliated with Minecraft.

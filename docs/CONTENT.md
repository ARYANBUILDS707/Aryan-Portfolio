# Approved Content — ARYAN.DEV

This is the **only** source of copy, facts and links for the site. `content/*.ts` must match this file. Anything not listed here must not appear on the site.

Status legend: ✅ approved (from the brief or Aryan's M0 instructions, 26 Nov 2026) · 📝 draft (needs Aryan's approval before launch) · ❓ missing (must be supplied; do not render until supplied)

## Identity and contact ✅

| Field    | Value                                         |
| -------- | --------------------------------------------- |
| Name     | Aryan Singh                                   |
| Role     | Full-Stack Developer                          |
| Brand    | ARYAN.DEV                                     |
| Tagline  | Turning ideas into things that actually work. |
| GitHub   | https://github.com/ARYANBUILDS707             |
| LinkedIn | https://www.linkedin.com/in/aryan-singh-77as/ |
| Email    | aryansingh345as@gmail.com                     |

**Excluded by instruction:** education, fourth-place achievements, invented statistics, PaySetu's live demo (for now), KAVACH accuracy or live-classification claims, and any contact form.

## Navigation ✅

Home · About · Projects · Experience · Achievements (five section links, `/#home` … `/#achievements`). Header CTA: **Let's Build →**, which goes to the Contact section (`/#contact`).

**Decision (Aryan, M7, 28 Nov 2026):** there is **no Contact nav link** (desktop or mobile menu). Let's Build is the only header link to Contact and shows Contact's active state; do not add a Contact link back.

## Home ✅

- Eyebrow ✅: **Hello, I'm** (shown in the approved Home reference)
- Name: **Aryan Singh** (rendered uppercase as ARYAN SINGH)
- Role: **Full-Stack Developer** (rendered uppercase)
- Tagline: **Turning ideas into things that actually work.**
- Primary CTA ✅: **View Resume** → `/resume/aryan-singh-resume.pdf`, opens in a new tab (see "Resume" below)
- Secondary CTA: **Explore My World** → `/#about`
- Social: GitHub, LinkedIn, Email

## About ✅ (approved by Aryan for M3, 27 Nov 2026)

- Eyebrow ✅: **About me** (rendered uppercase as ABOUT ME)
- Heading ✅: **A Curious Builder** (rendered in mixed case)
- Intro ✅ (three paragraphs, exactly):
  1. I'm a developer who enjoys turning ideas into things that actually work.
  2. Curious about how software works under the hood — from interfaces and APIs to databases and architecture.
  3. Currently exploring full-stack engineering, AI and scalable systems.
- Signature ✅: **Build. Break. Debug. Ship. Repeat.**
- Section heading ✅: **Tech Stack** (rendered uppercase as TECH STACK)
- Cabin illustration alt text: _Pixel-art wooden cabin with glowing windows, a stone path and a fence, between two blocky trees._ (describes the supplied artwork; no claims)
- Featured technologies on About ✅, in this order (upper row, then the offset lower row): **TypeScript, React, Next.js, Node.js, PostgreSQL** · **Prisma, Redis, FastAPI, Tailwind CSS, Playwright**. These ten are a selection from the full approved stack below; the other items stay approved and may appear elsewhere (for example the resume or project stacks).
- No education, generic filler or other personal details on this page.
- Full tech stack ✅ (exactly these 22 items, labelled as written, with no proficiency levels or percentages):

  | Group (proposed for layout) | Items                                             |
  | --------------------------- | ------------------------------------------------- |
  | Languages                   | JavaScript, TypeScript, HTML, CSS, Python (basic) |
  | Frontend                    | React, Next.js, Tailwind CSS                      |
  | Backend                     | Node.js, FastAPI, REST APIs                       |
  | Data                        | PostgreSQL, Redis, Prisma, Supabase               |
  | Testing and tools           | Playwright, Git, GitHub, Jira, Figma              |
  | Deployment                  | Vercel, Render                                    |

  The grouping is a layout proposal, not part of the approved copy. "Python (basic)" keeps its qualifier.

## Projects ✅ (card copy approved by Aryan for M4, 27 Nov 2026)

Section: eyebrow **Projects** (rendered PROJECTS), heading **Things I've Built** (mixed case), subtitle **A collection of products built to solve real-world problems.** Order: KAVACH 2.0 → DigiVault → PaySetu.

Every card has a title, an outlined category, a description, a **View Project** button (opens the details dialog on the page) and a **GitHub** button linking to the project's own repository (new tab). Repositories were verified on 27 Nov 2026 with `gh repo view` and an anonymous HTTP request (200): all three are **public** and reachable by any visitor.

**Details dialog copy** 📝 is condensed from each repository's README on its **default branch** (read 27 Nov 2026) and repeats the README's own limits. It makes **no contribution claims**: Aryan's role on each project is still unconfirmed (row 3 below). Aryan should review the wording before launch; the source file is `content/projects.ts`.

### KAVACH 2.0

- Category ✅: **SMS Fraud Analysis Platform**
- Description ✅: _Full-stack platform for SMS fraud analysis with a secure admin console, incident history and system status._
- GitHub ✅: https://github.com/ARYANBUILDS707/Kavach2.0 (public; owner ARYANBUILDS707; local clone remote matches)
- Details 📝 (README, `main`): overview (SMS MVP-1 is a local controlled demonstration); built: protected operator console (sessions, CSRF/Origin checks, roles, fail-closed Redis throttle), idempotent SMS/call ingestion, incident history and detail, system status, admin-only fictional-SMS page (message text never kept), login-free public site with recorded examples; stack: React, TypeScript, Vite, Python 3.12, FastAPI, SQLAlchemy, PostgreSQL, Redis, Playwright.
- **Constraints kept:** the SMS model is **disabled and not validated**, so **no accuracy claims** and no live-classification claims; no deployment, so **no live link**; voice/call analysis, correlation and deployment are stated as planned, not built.

### DigiVault

- Category ✅: **Tamper-Evident Evidence Vault**
- Description ✅: _Case-evidence system with AI redaction review, WebAuthn verification and a public court portal._
- GitHub ✅: https://github.com/HARDIKSINGH150206/digivault-BFB (public; **team repository owned by HARDIKSINGH150206**; default branch `dev`; the local clone's remote matches). Contributors on GitHub: HARDIKSINGH150206 (86 commits) and ARYANBUILDS707 (1 merged commit, PR #6 "Latest-Frontend").
- Attribution ✅ (as shown): the card's GitHub link is named "DigiVault on GitHub (team repository)"; the details say "Team project: winning project at the NITK Build for Billions hackathon. The repository belongs to teammate HARDIKSINGH150206." **No individual contribution is described.** The README has no team section.
- Details 📝 (README, `dev`): overview and problem from the README; built: per-page SHA-256 tile Merkle trees recomputed by the server, hash chain anchored on the Polygon Amoy testnet, AI-suggested redaction (OCR + NER) confirmed with a WebAuthn step-up, insert-only audit log, public court verification page; stack: Next.js 14, React 18, TypeScript, FastAPI, Tesseract OCR, spaCy, PostgreSQL, Prisma, MinIO, Solidity, Hardhat, Polygon Amoy, SimpleWebAuthn; status: hackathon MVP.

### PaySetu

- Category ✅: **MSME Payment Evidence Platform**
- Description ✅: _LegalTech platform to track payment deadlines, evidence and statutory interest for suppliers._
- GitHub ✅: https://github.com/ARYANBUILDS707/Srujana_hackathon2026_PaySetu (public; owner ARYANBUILDS707; local clone remote matches)
- Details 📝 (README, `main`): overview and problem from the README; built: DeemedClock deadlines from a versioned rule set, statutory interest calculator with assumptions shown, Evidence Vault (SHA-256 seals, integrity check, hash-chained timeline), Evidence Pack ZIP with a SHA-256 manifest, Udyam onboarding with a manual reviewer workflow; stack: Next.js, React, TypeScript, Tailwind CSS, Python 3.12, FastAPI, SQLAlchemy, PostgreSQL, Playwright; notes: built for Srujana Tech Fest 2026 (Legal Services track), prototype and **not legal advice**, interest figures illustrative.
- Live demo ⛔ **excluded**: the README still records the sign-in issue (26 Oct 2026). On 27 Nov 2026 the web app answered 200 but its `/api` proxy timed out, so the fix is **not verified**. No demo link is rendered anywhere.

### Detail routes ⏸

Not needed for M4: details open in an on-page dialog (ARCHITECTURE.md §2b). `/projects/[slug]` stays deferred (M7b) and would only be added for content the dialog can't hold.

### Not used

A full Projects UI mockup that arrived as `public/images/projects/image.png` (headings, cards and buttons baked into the image) was never production artwork or referenced by the site. **Removed at Aryan's request (27 Nov 2026).** The approved reference remains `docs/references/03-projects.png`.

## Experience ✅ (approved by Aryan for M5, 28 Nov 2026)

Rendered from `content/experience.ts`. **Decision (Aryan, 28 Nov 2026): the website shows only the Dhyana internship.** The Social Media Head role (THE BIG O, Tech Habba 2026) is not shown anywhere on the site; it stays recorded below for reference only. The resume PDF is unchanged and may still mention it.

- Eyebrow: **EXPERIENCE**
- Heading: **My Journey So Far** (mixed case, not uppercased)
- Subtitle: **Building real products, learning through experience.**

### Full-Stack Developer Intern ✅ (shown)

- Organisation: **Dhyana Arc Creation LLP**
- Dates: **July – September 2026**, displayed as **Jul 2026 – Sep 2026** (`<time datetime="2026-07">` / `"2026-09"`)
- Tags (in this order, each with a Lucide icon): **Dhyana Stays** (BedDouble), **Discovery Search** (Search), **AI Trip Planner** (Sparkles), **Backend APIs** (Code), **Database Integration** (Database)
- Logo: the original Dhyana Arc logo supplied by Aryan, not the AI-recreated mark in the reference, shown as a transparent-background derivative (`dhyana-logo-transparent.png`, ASSETS.md). It is decorative (`alt=""`) because the company name is in the text next to it.
- Certificate ✅: **View Certificate** button → `/certificates/dhyana-certificate.pdf` (new tab). Accessible name: "View Certificate: Dhyana Arc Creation LLP internship certificate (PDF) (opens in a new tab)". **Public distribution approved by Aryan on 28 Nov 2026**, including the company representative's name, phone number and email on page 2 and the institute name on page 1. The PDF is published as supplied (unmodified). As with the resume, facts in the PDF (e.g. the exact 19 July – 20 September 2026 dates) are not website copy unless approved here.
- ❓ Optional, not rendered: a one-line summary, the tech used, a company URL.

### Leadership — Social Media Head (not shown on the website)

- Organisation: THE BIG O (Coding Club)
- Context: Tech Habba 2026
- Dates: none supplied; do not invent them.
- **Not rendered** (Aryan's M5 decision above). Do not add it back without a new decision.

## Achievements ✅ (approved by Aryan for M6, 28 Nov 2026)

Rendered from `content/achievements.ts`. **Only one achievement is shown**, exactly as the supplied original certificate supports it. The certificate reads: _"in recognition for qualifying for the offline round and securing **1st place in Web3 & Privacy Track** at **Build for Billions** 24-hour hackathon hosted by National Institute of Technology Karnataka, Surathkal on **26th & 27th September 2026**"_ (Certificate of Appreciation, awarded to Aryan Singh, signed by three NITK convenors).

- Eyebrow: **ACHIEVEMENTS**
- Heading: **Quest Completed** (mixed case)
- Award (ribbon): **1st Place**
- Event: **Build for Billions Hackathon** (displayed in capitals)
- Track: **Web3 & Privacy Track**
- Location (badge): **NITK Surathkal**
- Date: **26–27 September 2026** (`<time datetime="2026-09-26">` and `"2026-09-27"`); replaces the earlier "September 2026"
- Certificate ✅: **View Certificate** button → `/certificates/nitk-surathkal.png` (new tab). Accessible name: "View Certificate: 1st place in the Web3 & Privacy Track, Build for Billions Hackathon (image) (opens in a new tab)". The file is the original (2500×1768 PNG, byte-identical to what Aryan supplied; only moved from `public/images/achievements/nitk-surathkal.PNG` to `public/certificates/`). **Public distribution approved by Aryan's M6 instruction (28 Nov 2026)**, including the three convenors' printed names and signatures and Aryan's name on it. Not altered, cropped or recompressed.

**Wording rule:** the placement is **track-specific**. Never write or imply an overall hackathon win ("winner of Build for Billions", "champion"). The track label always sits directly under the event name.

Not shown: fourth-place entries, education, the Social Media Head role, unrelated awards. Winning project (**DigiVault**, per Aryan's resume) is **not rendered** here: the certificate does not name a project.

## Resume ✅

- File: `public/resume/aryan-singh-resume.pdf` (one page, text-selectable, 37 KB).
- **Publication approved by Aryan on 27 Nov 2026**, including the personal contact details it contains (phone number, email, LinkedIn, GitHub, X).
- The website exclusions (education, fourth-place awards) apply to **website content only**. The PDF is published as supplied and may contain them. Facts in the PDF are not a source for website copy unless they are also approved in this file.

## Copy in the page references ✅

All copy shown in the page references (`docs/references/02-about.png` to `05-achievements.png`, and the Contact mockup) has been transcribed above and approved milestone by milestone (M3 to M7). Nothing from a mockup is rendered unless it is in this file.

## Contact ✅ (approved by Aryan for M7, 28 Nov 2026)

Rendered from `content/contact.ts`. The URLs are not repeated there: they come from the one list in `content/site.ts` (Identity above), so the header menu, Home and Contact can never disagree.

- Eyebrow: **CONTACT**
- Heading: **Let's Build Together** (mixed case)
- Supporting line ✅: _Have an idea, a role or a problem worth solving? Let's talk._
- Cards (each card is one link):

  | Title           | Detail                    | Action                                                            |
  | --------------- | ------------------------- | ----------------------------------------------------------------- |
  | Get in touch    | aryansingh345as@gmail.com | `mailto:aryansingh345as@gmail.com` (opens the visitor's mail app) |
  | Explore my code | ARYANBUILDS707            | https://github.com/ARYANBUILDS707 (new tab)                       |
  | Let's connect   | Aryan Singh               | https://www.linkedin.com/in/aryan-singh-77as/ (new tab)           |

- Actions: **Send Me an Email ↗** (`mailto:aryansingh345as@gmail.com`; accessible name "Send Me an Email at aryansingh345as@gmail.com") and **Back to Top ↑** (`/#home`).
- Not shown: phone numbers, education, other social accounts, a contact form, filler copy.

## Footer ✅ (approved by Aryan for M7, 28 Nov 2026)

- Credit: **Designed & Built by Aryan Singh**
- Motto: **Build. Break. Debug. Ship. Repeat.** (the same approved line as About's signature; `content/site.ts` reuses it)
- No links in the footer.

## Site metadata 📝

- Title pattern: `<Page> · Aryan Singh — Full-Stack Developer`, and on the home page `Aryan Singh — Full-Stack Developer`
- Description: `Aryan Singh is a full-stack developer turning ideas into things that actually work.`
- Production domain ❓ (needed for `metadataBase`, canonical URLs, sitemap and OG images).

## Missing content checklist

| #   | Item                                                               | Blocks                                                    |
| --- | ------------------------------------------------------------------ | --------------------------------------------------------- |
| 3   | Aryan's role per project (and approval of the details-dialog copy) | Project details (contribution text is omitted until then) |
| 5   | PaySetu sign-in issue verified or resolved                         | PaySetu live-demo link                                    |
| 6   | Project detail-page content                                        | Deferred detail routes                                    |
| 8   | Production domain                                                  | SEO / metadata                                            |

Resolved in M0: the tech-stack list, the public status of the KAVACH and PaySetu repos, DigiVault as the hackathon project, and the leadership dates (not shown).

Resolved on 27 Nov 2026: the resume PDF (supplied, publication approved), the achievement date (September 2026, since refined to 26–27 September 2026 from the certificate) and the About copy (approved for M3). Resolved on 28 Nov 2026: the Experience and Achievements copy and certificates (M5, M6), and the Contact copy, card titles and footer (M7). Rows 1, 2, 4 and 7 were resolved earlier; the remaining rows keep their original numbers.

KAVACH and PaySetu live-demo links stay excluded until verified. DigiVault attribution and other project-specific decisions are deferred to the Projects milestone (M4).

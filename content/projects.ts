import type { ProjectsSectionContent } from "./types";

/*
 * Mirrors docs/CONTENT.md (Projects). Card copy approved by Aryan for M4
 * (27 Nov 2026). Detail copy is condensed from each repository's own README
 * on its default branch (read 27 Nov 2026) and states the README's limits;
 * no contribution claims are made (not yet confirmed).
 */
export const projectsSection: ProjectsSectionContent = {
  eyebrow: "Projects",
  heading: "Things I’ve Built",
  subtitle: "A collection of products built to solve real-world problems.",
  projects: [
    {
      slug: "kavach",
      name: "KAVACH 2.0",
      category: "SMS Fraud Analysis Platform",
      icon: "shield",
      description:
        "Full-stack platform for SMS fraud analysis with a secure admin console, incident history and system status.",
      imageAlt:
        "Pixel-art stone fortress with a glowing blue shield and padlock between two code banners.",
      github: "https://github.com/ARYANBUILDS707/Kavach2.0",
      details: {
        overview:
          "A fraud-analysis platform that connects authorised SMS signals to explainable risk evidence for human review. The current release, SMS MVP-1, is a local controlled demonstration.",
        features: [
          "Protected operator console with server sessions, CSRF and Origin checks, roles and a fail-closed Redis throttle.",
          "Idempotent SMS and call event ingestion.",
          "Incident history and detail views, and a system status page.",
          "Admin-only page for submitting fictional SMS; message text is never kept.",
          "Login-free public site with recorded examples and no live analysis.",
        ],
        stack: [
          "React",
          "TypeScript",
          "Vite",
          "Python 3.12",
          "FastAPI",
          "SQLAlchemy",
          "PostgreSQL",
          "Redis",
          "Playwright",
        ],
        notes: [
          "The pretrained SMS model is integrated but disabled: it is not validated on KAVACH data, so no accuracy is claimed.",
          "No public deployment: the stack runs locally.",
          "Voice and call analysis, correlation and deployment are planned milestones, not built features.",
        ],
      },
    },
    {
      slug: "digivault",
      name: "DigiVault",
      category: "Tamper-Evident Evidence Vault",
      icon: "layers",
      description:
        "Case-evidence system with AI redaction review, WebAuthn verification and a public court portal.",
      imageAlt:
        "Pixel-art stone courthouse with golden scales of justice above its columns.",
      github: "https://github.com/HARDIKSINGH150206/digivault-BFB",
      teamRepository: { owner: "HARDIKSINGH150206" },
      details: {
        overview:
          "Tamper-evident evidence management for sensitive case documents: every page is hashed, every version chained and anchored on a public blockchain, and victim identity is redacted before anything leaves the system.",
        problem:
          "Digital evidence is often held as ordinary editable files with no built-in tamper detection, and victim identity can leak through shared and exported documents.",
        features: [
          "Every page is fingerprinted as a SHA-256 Merkle tree of image tiles, recomputed by the server before an upload is accepted.",
          "Each version is hash-chained to the previous one and anchored on the Polygon Amoy testnet.",
          "AI-suggested redaction (OCR and named-entity recognition), applied only after an officer confirms it with a WebAuthn step-up.",
          "Insert-only audit log that the application cannot update or delete.",
          "Public court verification page that needs no account and makes no call to DigiVault’s servers.",
        ],
        stack: [
          "Next.js 14",
          "React 18",
          "TypeScript",
          "FastAPI",
          "Tesseract OCR",
          "spaCy",
          "PostgreSQL",
          "Prisma",
          "MinIO",
          "Solidity",
          "Hardhat",
          "Polygon Amoy",
          "SimpleWebAuthn",
        ],
        notes: [
          "Team project: winning project at the NITK Build for Billions hackathon. The repository belongs to teammate HARDIKSINGH150206.",
          "Hackathon MVP: the README lists the gaps before production use.",
        ],
      },
    },
    {
      slug: "paysetu",
      name: "PaySetu",
      category: "MSME Payment Evidence Platform",
      icon: "card",
      description:
        "LegalTech platform to track payment deadlines, evidence and statutory interest for suppliers.",
      imageAlt:
        "Pixel-art merchant shop with a green-striped awning and a giant receipt with a green check mark.",
      github: "https://github.com/ARYANBUILDS707/Srujana_hackathon2026_PaySetu",
      details: {
        overview:
          "A LegalTech prototype that helps Indian micro and small enterprises track delayed-payment deadlines under the MSMED Act, 2006, organise evidence, estimate statutory interest and prepare structured evidence packs.",
        problem:
          "Every payment right under the MSMED Act is counted from the day of acceptance, but many small suppliers work informally and cannot prove when goods were delivered or accepted.",
        features: [
          "DeemedClock: the 15-day objection window, day of acceptance and payment due date, computed from a versioned rule set.",
          "Statutory interest calculator (compound, monthly rests, three times the bank rate) with its assumptions shown.",
          "Evidence Vault: every file sealed with a SHA-256 hash, with an integrity check over the hash-chained case timeline.",
          "Evidence Pack ZIP export with a SHA-256 manifest for every file.",
          "Udyam business onboarding with a manual reviewer workflow.",
        ],
        stack: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Python 3.12",
          "FastAPI",
          "SQLAlchemy",
          "PostgreSQL",
          "Playwright",
        ],
        notes: [
          "Built for Srujana Tech Fest 2026 (Legal Services track).",
          "A prototype, not legal advice; interest figures are illustrative.",
          "The live demo is not linked while a sign-in issue recorded in the README is unresolved.",
        ],
      },
    },
  ],
};

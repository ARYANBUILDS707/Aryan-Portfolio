import type { AboutContent } from "./types";

/** Mirrors docs/CONTENT.md (About), approved 27 Nov 2026. */
export const about: AboutContent = {
  eyebrow: "About me",
  heading: "A Curious Builder",
  paragraphs: [
    "I’m a developer who enjoys turning ideas into things that actually work.",
    "Curious about how software works under the hood — from interfaces and APIs to databases and architecture.",
    "Currently exploring full-stack engineering, AI and scalable systems.",
  ],
  signature: "Build. Break. Debug. Ship. Repeat.",
  cabinAlt:
    "Pixel-art wooden cabin with glowing windows, a stone path and a fence, between two blocky trees.",
  techHeading: "Tech Stack",
  featuredTech: [
    { name: "TypeScript", logo: "typescript" },
    { name: "React", logo: "react" },
    { name: "Next.js", logo: "nextjs" },
    { name: "Node.js", logo: "nodejs" },
    { name: "PostgreSQL", logo: "postgresql" },
    { name: "Prisma", logo: "prisma" },
    { name: "Redis", logo: "redis" },
    { name: "FastAPI", logo: "fastapi" },
    { name: "Tailwind CSS", logo: "tailwindcss" },
    { name: "Playwright", logo: "playwright" },
  ],
};

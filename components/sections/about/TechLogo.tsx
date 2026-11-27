import Image from "next/image";
import type { ReactNode } from "react";
import {
  SiFastapi,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { TechLogoKey } from "@/content/types";
import playwrightLogo from "@/public/images/about/logo-playwright.svg";

/*
 * Technology logos for the About tiles: Simple Icons (react-icons/si) in
 * their brand colours (tokens.css), except Playwright, which Simple Icons
 * does not carry: its official logo is shipped locally from playwright-core
 * (Apache-2.0), public/images/about/logo-playwright.svg. Decorative: the
 * visible label beside each logo names the technology.
 */
const ICON = "size-full";

const LOGOS: Record<TechLogoKey, ReactNode> = {
  // The TS mark's letters are cut out; a cream backing makes them white.
  typescript: (
    <span className="block size-full rounded-[8%] bg-cream">
      <SiTypescript className={`${ICON} text-tech-typescript`} />
    </span>
  ),
  react: <SiReact className={`${ICON} text-tech-react`} />,
  nextjs: <SiNextdotjs className={`${ICON} text-cream`} />,
  nodejs: <SiNodedotjs className={`${ICON} text-tech-nodejs`} />,
  postgresql: <SiPostgresql className={`${ICON} text-tech-postgresql`} />,
  prisma: <SiPrisma className={`${ICON} text-cream`} />,
  redis: <SiRedis className={`${ICON} text-tech-redis`} />,
  fastapi: <SiFastapi className={`${ICON} text-tech-fastapi`} />,
  tailwindcss: <SiTailwindcss className={`${ICON} text-tech-tailwindcss`} />,
  playwright: (
    <Image src={playwrightLogo} alt="" className="size-full scale-125" />
  ),
};

interface TechLogoProps {
  logo: TechLogoKey;
  className?: string;
}

export function TechLogo({ logo, className }: TechLogoProps) {
  return (
    <span aria-hidden="true" className={className}>
      {LOGOS[logo]}
    </span>
  );
}

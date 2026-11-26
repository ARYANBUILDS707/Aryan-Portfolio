import { Lexend, Press_Start_2P } from "next/font/google";

/**
 * Display / wordmark: Press Start 2P (SIL OFL 1.1). Closest licensed match to
 * the reference's heavy, stepped pixel lettering (see docs/DESIGN.md §3).
 */
export const pixelFont = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-press-start",
});

/**
 * UI / body: Lexend (SIL OFL 1.1), variable weight. Matches the reference's
 * geometric navigation, button and tagline text.
 */
export const sansFont = Lexend({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lexend",
});

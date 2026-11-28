import type { AchievementsSectionContent } from "./types";

/*
 * Mirrors docs/CONTENT.md (Achievements), approved by Aryan for M6
 * (28 Nov 2026) and supported by the original certificate
 * (public/certificates/nitk-surathkal.png): "qualifying for the offline
 * round and securing 1st place in Web3 & Privacy Track at Build for Billions
 * 24-hour hackathon hosted by National Institute of Technology Karnataka,
 * Surathkal on 26th & 27th September 2026".
 *
 * The placement is TRACK-specific: never describe it as an overall
 * hackathon win. Only this one achievement is shown. Publication of the
 * certificate was approved by Aryan's M6 instruction; remove `certificate`
 * to hide the button.
 */
export const achievementsSection: AchievementsSectionContent = {
  eyebrow: "Achievements",
  heading: "Quest Completed",
  achievement: {
    award: "1st Place",
    event: "Build for Billions Hackathon",
    track: "Web3 & Privacy Track",
    location: "NITK Surathkal",
    date: {
      start: { label: "26", dateTime: "2026-09-26" },
      end: { label: "27 September 2026", dateTime: "2026-09-27" },
      separator: "–",
    },
    certificate: {
      href: "/certificates/nitk-surathkal.png",
      label: "View Certificate",
      accessibleName:
        "View Certificate: 1st place in the Web3 & Privacy Track, Build for Billions Hackathon (image)",
    },
  },
};

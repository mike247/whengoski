import type { CountdownConfig } from "./countdown-types";

/**
 * Set the countdown here. Include a timezone offset so every visitor counts
 * down to the same instant, e.g. +13:00 for New Zealand daylight time.
 */
export const countdownConfig = {
  targetDate: "2027-02-05T22:10:00+12:00",
  timeZone: "Pacific/Auckland",
  brandTitle: "WHEN GO SKI?",
  eyebrow: "Borat is calling",
  title: "Until we ski",
  completedTitle: "It's time to ski",
  description: "Counting down to fresh tracks, cold air, and the first run.",
  theme: {
    background: "#091512",
    backgroundAlt: "#050b0a",
    surface: "rgba(34, 89, 64, 0.38)",
    text: "#f3f5eb",
    muted: "#9aa9a2",
    accent: "#c9ff58",
    glow: "#72ffb0",
  },
} as const satisfies CountdownConfig;

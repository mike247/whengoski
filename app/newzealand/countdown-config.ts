import type { CountdownConfig } from "../countdown-types";

/** Set the independent New Zealand countdown here. */
export const newZealandCountdownConfig = {
  targetDate: "2027-03-17T08:00:00+12:00",
  timeZone: "Pacific/Auckland",
  brandTitle: "CLOSING THE DISTANCE",
  eyebrow: "Michael is missing you",
  title: "Until cuddles and love",
  completedTitle: "It's time close the distance",
  description: "Counting down to the big New Zealand adventure.",
  theme: {
    background: "#160d17",
    backgroundAlt: "#0b080d",
    surface: "rgba(112, 46, 86, 0.38)",
    text: "#fff5fa",
    muted: "#bba7b2",
    accent: "#ff8fc7",
    glow: "#ff68b5",
  },
} as const satisfies CountdownConfig;

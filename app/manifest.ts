import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "When Go Ski?",
    short_name: "When Go Ski",
    description: "A countdown to the mountain.",
    start_url: "/",
    display: "standalone",
    background_color: "#07100f",
    theme_color: "#07100f",
  };
}

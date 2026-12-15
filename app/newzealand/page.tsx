import type { Metadata } from "next";
import { CountdownPage } from "../countdown-page";
import { newZealandCountdownConfig } from "./countdown-config";

export const metadata: Metadata = {
  title: newZealandCountdownConfig.title,
  description: newZealandCountdownConfig.description,
  openGraph: {
    title: newZealandCountdownConfig.title,
    description: newZealandCountdownConfig.description,
    type: "website",
    siteName: "When Go Ski?",
  },
  twitter: {
    card: "summary_large_image",
    title: newZealandCountdownConfig.title,
    description: newZealandCountdownConfig.description,
  },
};

export default function NewZealand() {
  return <CountdownPage config={newZealandCountdownConfig} />;
}

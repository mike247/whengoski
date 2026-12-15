import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { countdownConfig } from "./countdown-config";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: countdownConfig.title,
  description: countdownConfig.description,
  applicationName: "When Go Ski?",
  openGraph: {
    title: countdownConfig.title,
    description: countdownConfig.description,
    type: "website",
    siteName: "When Go Ski?",
  },
  twitter: {
    card: "summary_large_image",
    title: countdownConfig.title,
    description: countdownConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07100f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DigitalAgency v0.0 — Astral Campaign Prototype",
  description:
    "Frontend-only clickable prototype of the Astral Adhesives SEO growth campaign, reconstructed for review.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

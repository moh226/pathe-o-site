import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Maison Pathé'O - Le fil d'une élégance africaine",
    template: "%s | Maison Pathé'O",
  },
  description:
    "Maison Pathé'O, Abidjan. Depuis 1971, une élégance africaine taillée à la main. Collections, sur-mesure, ateliers et histoire.",
  openGraph: {
    title: "Maison Pathé'O",
    description:
      "Depuis 1971, le fil d'une élégance africaine. Collections, sur-mesure, ateliers.",
    type: "website",
    locale: "fr_FR",
    siteName: "Maison Pathé'O",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E2A5A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ivoire text-encre">
        <SiteHeader />
        <div id="contenu">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}

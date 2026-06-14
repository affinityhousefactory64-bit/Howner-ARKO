import type { Metadata, Viewport } from "next";
import { Libre_Bodoni, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";

// Display éditorial (titres magistraux) — pairing « Magazine » (ui-ux-pro-max)
const display = Libre_Bodoni({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
// Texte courant net
const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});
// Légendes / labels
const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://howner.fr"),
  title: "HOWNER · ARKO — Une maison. Réduite. Pas diminuée.",
  description:
    "ARKO : une maison compacte d'architecte de 40 m², livrée prête à vivre. Série 01 — 12 exemplaires numérotés. Découvrir, configurer, réserver.",
  keywords: ["ARKO", "HOWNER", "maison compacte", "maison d'architecte", "40 m²"],
  openGraph: {
    title: "HOWNER · ARKO — Une maison. Réduite. Pas diminuée.",
    description:
      "Une maison compacte d'architecte de 40 m², livrée prête à vivre. Série 01 — 12 exemplaires numérotés.",
    type: "website",
    locale: "fr_FR",
    siteName: "HOWNER",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4f1ea",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

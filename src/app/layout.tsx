import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";

// Display éditorial serif caractériel (avec retenue) — Fraunces variable (opsz)
const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});
// Texte courant net
const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});
// Légendes / labels
const mono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://howner.fr"),
  title: "HOWNER · ARKO — Une maison. Réduite. Pas diminuée.",
  description:
    "ARKO : deux maisons d'architecte — Arko One 20 m² et Arko Max 40 m², livrées prêtes à vivre. Série 01 numérotée. Découvrir, configurer, réserver.",
  keywords: ["ARKO", "HOWNER", "maison compacte", "maison d'architecte", "20 m²", "40 m²"],
  openGraph: {
    title: "HOWNER · ARKO — Une maison. Réduite. Pas diminuée.",
    description:
      "Deux maisons d'architecte — Arko One 20 m² et Arko Max 40 m², livrées prêtes à vivre. Série 01 numérotée.",
    type: "website",
    locale: "fr_FR",
    siteName: "HOWNER",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#e7e3da",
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

import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL("https://howner.fr"),
  title: "HOWNER · ARKO — Une maison. Réduite. Pas diminuée.",
  description:
    "ARKO : une maison compacte d'architecte de 40 m², livrée prête à vivre. Série 01 — 12 exemplaires numérotés. Découvrir, configurer, réserver.",
  keywords: [
    "ARKO",
    "HOWNER",
    "maison compacte",
    "maison d'architecte",
    "40 m²",
  ],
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
  themeColor: "#f8f7f3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
    >
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

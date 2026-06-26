import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { BRAND, MODELS } from "@/lib/site";

// Données structurées Product/Offer (deux modèles)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "HOWNER ARKO",
  description:
    "Maison compacte d'architecte, livrée prête à vivre. Deux modèles : Arko One 20 m² et Arko Max 40 m².",
  brand: { "@type": "Brand", name: BRAND.maker },
  category: "Maison d'architecte",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "EUR",
    lowPrice: Math.min(...MODELS.map((m) => m.price)),
    highPrice: Math.max(...MODELS.map((m) => m.price)),
    offerCount: MODELS.length,
    availability: "https://schema.org/LimitedAvailability",
    offers: MODELS.map((m) => ({
      "@type": "Offer",
      name: `${m.name} — ${m.area}`,
      price: m.price,
      priceCurrency: "EUR",
      url: "https://howner.fr/#reserver",
      availability: "https://schema.org/LimitedAvailability",
    })),
  },
};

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
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:text-canvas"
        >
          Aller au contenu
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

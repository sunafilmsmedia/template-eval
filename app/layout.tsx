import type { Metadata } from "next";
import Script from "next/script";
import { Outfit } from "next/font/google";
import MetaPixel from "@/components/MetaPixel";
import Clarity from "@/components/Clarity";
import { BRAND } from "@/lib/brand";
import "./globals.css";

// STAND-IN de « Coco Sharp Bold » — Outfit (géométrique moderne, proche de
// Coco Sharp). Pour utiliser le vrai Coco Sharp : place les fichiers dans
// app/fonts/ et remplace ce bloc par un `next/font/local` (voir README).
//
// Corps de texte.
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// Titres / display (utilisé par les classes `font-serif`).
const outfitDisplay = Outfit({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${BRAND.teamName} — Est-ce le bon moment pour vendre ?`,
  description: `Une estimation personnalisée, propulsée par l'intelligence artificielle, pour savoir si le moment est favorable à la vente de votre propriété en ${BRAND.region}.`,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://exemple.vercel.app"),
  openGraph: {
    title: "Est-ce le bon moment pour vendre votre propriété ?",
    description: `Estimation personnalisée — Équipe ${BRAND.teamName}, courtiers immobiliers en ${BRAND.region}.`,
    locale: "fr_CA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA" className={`${outfit.variable} ${outfitDisplay.variable}`}>
      <body className="min-h-screen antialiased">
        <MetaPixel />
        <Clarity />
        {children}
        <footer style={{ textAlign: 'center', padding: '12px 16px', fontSize: '11px', opacity: 0.5 }}>
          <a href="https://sunafilmsmedia.com" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
            Conçu par Suna Films Media
          </a>
        </footer>
        <Script
          src="https://clarity-scanner.vercel.app/tracker.js"
          data-project={process.env.NEXT_PUBLIC_CLARITY_SCANNER_PROJECT ?? BRAND.slug}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

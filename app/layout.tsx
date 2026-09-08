import type { Metadata } from "next";
import Script from "next/script";
import { Archivo, Archivo_Black } from "next/font/google";
import MetaPixel from "@/components/MetaPixel";
import Clarity from "@/components/Clarity";
import { BRAND } from "@/lib/brand";
import "./globals.css";

// Corps de texte — Archivo (grotesque moderne, plusieurs graisses).
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// Titres / display — Archivo Black (une seule graisse ultra-grasse).
// On l'expose sur --font-serif car c'est la variable utilisée par toutes
// les classes `font-serif` (titres, gros chiffres, signature).
const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: "400",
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
    <html lang="fr-CA" className={`${archivo.variable} ${archivoBlack.variable}`}>
      <body className="min-h-screen antialiased">
        <MetaPixel />
        <Clarity />
        {children}
        <Script
          src="https://clarity-scanner.vercel.app/tracker.js"
          data-project={process.env.NEXT_PUBLIC_CLARITY_SCANNER_PROJECT ?? BRAND.slug}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

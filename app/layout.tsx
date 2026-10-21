import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Outfit } from "next/font/google";
import { Footer, MobileBar } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/lib/content";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
});

const description =
  "Centre de formation professionnelle à Porto-Novo : photographie, cadrage et montage vidéo, graphisme, création de contenu, community management, développement web et pilotage de drone. En face de l’EPP Houinvié-Djassin.";

export const metadata: Metadata = {
  title: "Kovart Digital School — Quand l’avenir vous ouvre ses portes",
  description,
  applicationName: site.name,
  openGraph: {
    title: "Kovart Digital School",
    description: site.slogan + " Formations certifiées en image et numérique à Porto-Novo.",
    locale: "fr_FR",
    type: "website",
    siteName: site.name,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  alternateName: site.short,
  description,
  telephone: site.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Quartier Houinvié, maison R+1 gris et blanc, en face de l’EPP Houinvié-Djassin",
    addressLocality: "Porto-Novo",
    addressCountry: "BJ",
  },
  areaServed: "Porto-Novo",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${outfit.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        <a className="skip" href="#contenu">
          Aller au contenu
        </a>
        <Header />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}

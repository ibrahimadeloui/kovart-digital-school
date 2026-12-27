import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Outfit } from "next/font/google";
import { Footer, MobileBar } from "@/components/footer";
import { Header } from "@/components/header";
import { WomenScholarshipPopup } from "@/components/women-scholarship-popup";
import { ceoBio, site } from "@/lib/content";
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
  "Kovart Digital Studios & Kovart Digital School (KDS) à Porto-Novo : production audiovisuelle (photo, vidéo, drone stabilisé & FPV, design), communication digitale (KDS Medias) et formations professionnelles certifiées aux métiers créatifs.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kovart-digital-school.vercel.app"),
  title: "Kovart Digital School & Studios (KDS) — Porto-Novo, Bénin",
  description,
  applicationName: site.name,
  openGraph: {
    title: "Kovart Digital School & Studios (KDS)",
    description:
      site.slogan +
      " Production audiovisuelle, communication digitale et formations certifiées à Porto-Novo.",
    locale: "fr_FR",
    type: "website",
    siteName: site.name,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  alternateName: [site.short, site.company],
  foundingDate: String(site.founded),
  founder: {
    "@type": "Person",
    name: ceoBio.name,
    jobTitle: "Fondateur & PDG",
  },
  description,
  telephone: site.phoneTel,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Quartier Houinvié, maison R+1 gris et blanc, en face de l’EPP Houinvié-Djassin",
    addressLocality: "Porto-Novo",
    addressCountry: "BJ",
  },
  areaServed: ["Porto-Novo", "Bénin"],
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
        <WomenScholarshipPopup />
      </body>
    </html>
  );
}

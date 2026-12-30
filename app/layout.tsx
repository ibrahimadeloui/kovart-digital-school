import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Outfit } from "next/font/google";
import { Footer, MobileBar } from "@/components/footer";
import { Header } from "@/components/header";
import { WomenScholarshipPopup } from "@/components/women-scholarship-popup";
import { ceoBio, filieres, site } from "@/lib/content";
import { GOOGLE_SITE_VERIFICATION, SEO_KEYWORDS, SITE_URL } from "@/lib/seo";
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

const defaultTitle =
  "Kovart Digital School & Studios (KDS) — Audiovisuel, Drone & Formations à Porto-Novo, Bénin";

const description =
  "Kovart Digital Studios & Kovart Digital School (KDS) à Porto-Novo : production audiovisuelle (photo, vidéo, drone stabilisé & FPV, design), communication digitale (KDS Medias) et formations professionnelles certifiées aux métiers créatifs au Bénin.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | Kovart Digital (KDS)",
  },
  description,
  keywords: SEO_KEYWORDS,
  applicationName: site.name,
  authors: [{ name: ceoBio.name }, { name: site.company }],
  creator: site.company,
  publisher: site.company,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: GOOGLE_SITE_VERIFICATION
    ? { google: GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    title: defaultTitle,
    description:
      site.slogan +
      " Production audiovisuelle, communication digitale et formations certifiées à Porto-Novo, Bénin.",
    url: SITE_URL,
    locale: "fr_FR",
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: site.name,
      alternateName: [site.short, site.company, "KDS Studios", "KDS School", "KDS Medias"],
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo-kds-transparent.png`,
      image: `${SITE_URL}/opengraph-image.png`,
      foundingDate: String(site.founded),
      founder: {
        "@type": "Person",
        name: ceoBio.name,
        jobTitle: "Fondateur & PDG",
        award: [
          "Lauréat Meilleur Photographe — Union européenne au Bénin (2022)",
          "Prix François Sergy de Photojournalisme (2023)",
        ],
      },
      description,
      telephone: site.phoneTel,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Quartier Houinvié, maison R+1 gris et blanc, en face de l’EPP Houinvié-Djassin",
        addressLocality: "Porto-Novo",
        addressRegion: "Ouémé",
        addressCountry: "BJ",
      },
      areaServed: [
        "Porto-Novo",
        "Cotonou",
        "Abomey-Calavi",
        "Ouémé",
        "Bénin",
        "Afrique de l'Ouest",
      ],
      knowsAbout: [
        ...filieres.map((f) => f.title),
        "Production audiovisuelle",
        "Drone stabilisé DJI & FPV",
        "Communication digitale",
        "Photographie professionnelle",
        "Vidéographie événementielle et corporate",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Filières certifiées Kovart Digital School",
        itemListElement: filieres.map((f, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Course",
            name: f.title,
            description: f.text,
            provider: {
              "@id": `${SITE_URL}/#organization`,
            },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: site.name,
      inLanguage: "fr-BJ",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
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

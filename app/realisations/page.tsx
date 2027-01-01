import type { Metadata } from "next";
import { ConversionPortfolio } from "@/components/conversion-portfolio";
import { DEFAULT_OG_IMAGES, PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Réalisations & Portfolio Projets",
  description:
    "Découvrez 13 projets réels KDS Studios au Bénin (mode, studio, beauté, drone DJI, événements, culinaire, ONG) et demandez votre devis sous 24h.",
  keywords: [...PAGE_KEYWORDS.realisations],
  alternates: {
    canonical: "/realisations",
  },
  openGraph: {
    title: "Réalisations & Portfolio Projets | Kovart Digital (KDS)",
    description:
      "Découvrez 13 projets réels KDS Studios au Bénin (mode, studio, beauté, drone DJI, événements, culinaire, ONG) et demandez votre devis sous 24h.",
    url: `${SITE_URL}/realisations`,
    type: "website",
    locale: "fr_FR",
    siteName: "Kovart Digital School",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Réalisations & Portfolio Projets | Kovart Digital (KDS)",
    description:
      "Découvrez 13 projets réels KDS Studios au Bénin (mode, studio, beauté, drone DJI, événements, culinaire, ONG) et demandez votre devis sous 24h.",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

export default function RealisationsPage() {
  return (
    <main id="contenu">
      <ConversionPortfolio showHero />
    </main>
  );
}

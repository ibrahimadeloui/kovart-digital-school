import type { Metadata } from "next";
import { ConversionPortfolio } from "@/components/conversion-portfolio";
import { PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Réalisations & Portfolio Clients — Projets KDS Studios",
  description:
    "Découvrez 10 projets réels réalisés par Kovart Digital Studios (drone DJI, événements nationaux, portraits corporate, campagnes restaurants, mariages & ONG) et obtenez votre devis personnalisé sous 24h.",
  keywords: [...PAGE_KEYWORDS.realisations],
  alternates: {
    canonical: "/realisations",
  },
  openGraph: {
    title: "Réalisations & Portfolio Clients — KDS Studios",
    description:
      "10 études de cas réelles en photo, vidéo, drone DJI et communication visuelle au Bénin. Devis personnalisé sous 24h.",
    url: `${SITE_URL}/realisations`,
    type: "website",
  },
};

export default function RealisationsPage() {
  return (
    <main id="contenu">
      <ConversionPortfolio showHero />
    </main>
  );
}

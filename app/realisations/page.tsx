import type { Metadata } from "next";
import { ConversionPortfolio } from "@/components/conversion-portfolio";

export const metadata: Metadata = {
  title: "Réalisations & Portfolio Clients — Projets KDS Studios | Devis sous 24h",
  description:
    "Découvrez 10 projets réels réalisés par Kovart Digital Studios (drone DJI, événements nationaux, portraits corporate, campagnes restaurants, mariages & ONG) et obtenez votre devis personnalisé sous 24h.",
};

export default function RealisationsPage() {
  return (
    <main id="contenu">
      <ConversionPortfolio showHero />
    </main>
  );
}

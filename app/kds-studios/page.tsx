import type { Metadata } from "next";
import { ConversionPortfolio } from "@/components/conversion-portfolio";
import { StudiosShowcase } from "@/components/studios-showcase";

export const metadata: Metadata = {
  title: "KDS Studios — Production Audiovisuelle, Drone, Portfolio Projets & Devis",
  description:
    "Confiez votre image à KDS Studios à Porto-Novo : découvrez nos 10 projets clients documentés (drone DJI, événements nationaux, corporate, restauration, mariages), notre showcase 3D et demandez votre devis sous 24h.",
};

export default function KdsStudiosPage() {
  return (
    <main id="contenu">
      <StudiosShowcase />
      <ConversionPortfolio showHero={false} />
    </main>
  );
}

import type { Metadata } from "next";
import { ConversionPortfolio } from "@/components/conversion-portfolio";
import { StudiosShowcase } from "@/components/studios-showcase";
import { PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "KDS Studios — Production Audiovisuelle, Drone DJI & FPV",
  description:
    "Confiez votre image à KDS Studios à Porto-Novo : découvrez nos 10 projets clients documentés (drone DJI, événements nationaux, corporate, restauration, mariages), notre showcase 3D et demandez votre devis sous 24h.",
  keywords: [...PAGE_KEYWORDS.studios],
  alternates: {
    canonical: "/kds-studios",
  },
  openGraph: {
    title: "KDS Studios — Production Audiovisuelle & Drone à Porto-Novo",
    description:
      "Photographie, vidéographie, pilotage de drone DJI & FPV, couverture événementielle et films institutionnels au Bénin.",
    url: `${SITE_URL}/kds-studios`,
    type: "website",
  },
};

export default function KdsStudiosPage() {
  return (
    <main id="contenu">
      <StudiosShowcase />
      <ConversionPortfolio showHero={false} />
    </main>
  );
}

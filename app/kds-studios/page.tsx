import type { Metadata } from "next";
import { ConversionPortfolio } from "@/components/conversion-portfolio";
import { StudiosShowcase } from "@/components/studios-showcase";
import { DEFAULT_OG_IMAGES, PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "KDS Studios — Photo, Vidéo & Drone",
  description:
    "Studio de production audiovisuelle à Porto-Novo : photo, vidéo, drone DJI & FPV, films institutionnels et reportages au Bénin. Devis sous 24h.",
  keywords: [...PAGE_KEYWORDS.studios],
  alternates: {
    canonical: "/kds-studios",
  },
  openGraph: {
    title: "KDS Studios — Photo, Vidéo & Drone | Kovart Digital (KDS)",
    description:
      "Studio de production audiovisuelle à Porto-Novo : photo, vidéo, drone DJI & FPV, films institutionnels et reportages au Bénin. Devis sous 24h.",
    url: `${SITE_URL}/kds-studios`,
    type: "website",
    locale: "fr_FR",
    siteName: "Kovart Digital School",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "KDS Studios — Photo, Vidéo & Drone | Kovart Digital (KDS)",
    description:
      "Studio de production audiovisuelle à Porto-Novo : photo, vidéo, drone DJI & FPV, films institutionnels et reportages au Bénin. Devis sous 24h.",
    images: [`${SITE_URL}/opengraph-image.png`],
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

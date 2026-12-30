import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Kovart Digital School & Studios (KDS) — Audiovisuel, Drone & Formations à Porto-Novo",
  description:
    "Kovart Digital (KDS) à Porto-Novo : studio de production audiovisuelle & drone DJI/FPV (KDS Studios), centre de formation certifié en 7 filières (KDS School) et agence de communication digitale (KDS Medias).",
  keywords: [...PAGE_KEYWORDS.home],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kovart Digital School & Studios (KDS) — Porto-Novo, Bénin",
    description:
      "Production audiovisuelle, drone stabilisé & FPV, communication digitale et formations certifiées aux métiers créatifs au Bénin.",
    url: `${SITE_URL}/`,
    type: "website",
  },
};

export default function Page() {
  return (
    <main id="contenu">
      <HomePage />
    </main>
  );
}

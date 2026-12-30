import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { DEFAULT_OG_IMAGES, PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Kovart Digital (KDS) — Audiovisuel, Drone & École à Porto-Novo",
  },
  description:
    "Kovart Digital (KDS) à Porto-Novo : studio audiovisuel & drone DJI/FPV, agence digitale et 7 formations certifiées aux métiers créatifs au Bénin.",
  keywords: [...PAGE_KEYWORDS.home],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kovart Digital (KDS) — Audiovisuel, Drone & École à Porto-Novo",
    description:
      "Kovart Digital (KDS) à Porto-Novo : studio audiovisuel & drone DJI/FPV, agence digitale et 7 formations certifiées aux métiers créatifs au Bénin.",
    url: `${SITE_URL}/`,
    type: "website",
    locale: "fr_FR",
    siteName: "Kovart Digital School",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Kovart Digital (KDS) — Audiovisuel, Drone & École à Porto-Novo",
    description:
      "Kovart Digital (KDS) à Porto-Novo : studio audiovisuel & drone DJI/FPV, agence digitale et 7 formations certifiées aux métiers créatifs au Bénin.",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

export default function Page() {
  return (
    <main id="contenu">
      <HomePage />
    </main>
  );
}

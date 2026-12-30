import type { Metadata } from "next";
import Link from "next/link";
import { ActivitiesTimeline } from "@/components/activities-timeline";
import { DEFAULT_OG_IMAGES, PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Activités & Temps Forts 2024–2025",
  description:
    "Les 20 temps forts de Kovart Digital School (2024–2025) : soutenances, masterclass, Imolè Kids, bourses Women Empowerment, Octobre Rose et Gala KDS.",
  keywords: [...PAGE_KEYWORDS.actualites],
  alternates: {
    canonical: "/actualites",
  },
  openGraph: {
    title: "Activités & Temps Forts 2024–2025 | Kovart Digital (KDS)",
    description:
      "Les 20 temps forts de Kovart Digital School (2024–2025) : soutenances, masterclass, Imolè Kids, bourses Women Empowerment, Octobre Rose et Gala KDS.",
    url: `${SITE_URL}/actualites`,
    type: "website",
    locale: "fr_FR",
    siteName: "Kovart Digital School",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Activités & Temps Forts 2024–2025 | Kovart Digital (KDS)",
    description:
      "Les 20 temps forts de Kovart Digital School (2024–2025) : soutenances, masterclass, Imolè Kids, bourses Women Empowerment, Octobre Rose et Gala KDS.",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

export default function ActualitesPage() {
  return (
    <main id="contenu">
      <section className="bg-navy pt-28 pb-14 text-cream lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
            Actualités & Vie de l’Institution
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl">
            Les activités et temps forts de KDS (2024 – 2025).
          </h1>
          <p className="mt-4 max-w-2xl text-base text-cream/80 md:text-lg">
            Soutenances, masterclass professionnelles, pré-rentrées boursières, sorties
            pédagogiques, programme <strong>Imole Kids</strong>, sensibilisation{" "}
            <strong>Octobre Rose</strong> et <strong>Gala Les Étoiles de KDS</strong> : une
            école vivante toute l’année à Porto-Novo.
          </p>
        </div>
      </section>

      <section className="bg-paper px-4 py-14 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <ActivitiesTimeline />

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-ink/10 bg-navy p-8 text-cream sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                Rejoindre la prochaine promotion
              </p>
              <h2 className="mt-2 font-serif text-3xl text-white">
                Prenez part aux prochaines rentrées et masterclass KDS.
              </h2>
            </div>
            <Link
              href="/contact?pole=school"
              className="shrink-0 bg-orange px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white"
            >
              S’inscrire maintenant →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

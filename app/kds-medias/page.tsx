import type { Metadata } from "next";
import Link from "next/link";
import { mediasCapabilities, mediasOffers, whatsappQuoteFor } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { DEFAULT_OG_IMAGES, PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "KDS Medias — Agence Digitale Bénin",
  description:
    "Agence de communication digitale à Porto-Novo : stratégie digitale, réseaux sociaux, interviews, reportages et couverture médiatique au Bénin.",
  keywords: [...PAGE_KEYWORDS.medias],
  alternates: {
    canonical: "/kds-medias",
  },
  openGraph: {
    title: "KDS Medias — Agence Digitale Bénin | Kovart Digital (KDS)",
    description:
      "Agence de communication digitale à Porto-Novo : stratégie digitale, réseaux sociaux, interviews, reportages et couverture médiatique au Bénin.",
    url: `${SITE_URL}/kds-medias`,
    type: "website",
    locale: "fr_FR",
    siteName: "Kovart Digital School",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "KDS Medias — Agence Digitale Bénin | Kovart Digital (KDS)",
    description:
      "Agence de communication digitale à Porto-Novo : stratégie digitale, réseaux sociaux, interviews, reportages et couverture médiatique au Bénin.",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

export default function KdsMediasPage() {
  return (
    <main id="contenu">
      <section className="bg-navy pt-28 pb-16 text-cream lg:pt-36 lg:pb-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="hero-line text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              Pôle Communication & Médias · KDS Medias
            </p>
            <h1
              className="hero-line mt-4 font-serif text-[clamp(2.5rem,6vw,5.2rem)] leading-[0.95] tracking-[-0.035em] text-white"
              style={{ animationDelay: "0.08s" }}
            >
              La vitrine des talents audiovisuels.
            </h1>
            <p
              className="hero-line mt-6 max-w-2xl text-base leading-relaxed text-cream/80 md:text-lg"
              style={{ animationDelay: "0.18s" }}
            >
              <strong>KDS Medias</strong> valorise les entreprises, les institutions, les
              initiatives et les talents à travers une stratégie digitale structurée, des
              contenus éditoriaux percutants et des productions audiovisuelles régulières.
            </p>
            <div
              className="hero-line mt-8 flex flex-wrap gap-3.5"
              style={{ animationDelay: "0.28s" }}
            >
              <Link
                href="/contact?pole=medias"
                className="shine bg-orange px-6 py-3.5 text-sm font-semibold text-white"
              >
                Demander une proposition commerciale
              </Link>
              <Link
                href="/kds-studios"
                className="border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:border-orange"
              >
                Voir nos productions photo & vidéo
              </Link>
            </div>
          </div>

          <div className="hero-visual lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-white p-2.5 shadow-xl">
              <img
                src="/images/studios/gnsd-demo-mobile.jpg"
                alt="Stratégie mobile et communication digitale à KDS"
                className="block h-auto w-full rounded-xl"
              />
              <figcaption className="px-2 pt-3 pb-1 text-xs font-semibold text-navy">
                Stratégie éditoriale, social media et formats digitaux par KDS Medias.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* EXPERTISES KDS MEDIAS */}
      <section className="border-b border-ink/10 bg-cream px-4 py-14 sm:px-6 md:px-8 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
            01 — Savoir-faire éditorial & digital
          </p>
          <h2 className="mt-3 font-serif text-3xl text-navy sm:text-5xl">
            Huit leviers pour amplifier votre visibilité.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mediasCapabilities.map((cap, idx) => (
              <Reveal key={cap} delay={(idx % 4) * 60}>
                <div className="flex h-full items-start gap-3 border border-ink/10 bg-white p-5">
                  <span className="font-serif text-xl text-orange">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-navy">{cap}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LES 5 OFFRES COMMERCIALES */}
      <section className="bg-paper px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              02 — Formules d’Accompagnement
            </p>
            <h2 className="mt-3 font-serif text-4xl text-navy md:text-6xl">
              Des offres adaptées à votre envergure.
            </h2>
            <p className="mt-4 text-ink/75">
              Chaque accompagnement est dimensionné sur mesure selon vos objectifs, vos canaux
              prioritaires et votre rythme de publication.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {mediasOffers.map((offer, idx) => {
              const isFeatured = "featured" in offer && offer.featured;
              return (
                <Reveal key={offer.name} delay={(idx % 3) * 85}>
                  <article
                    className={`flex h-full flex-col justify-between border p-7 ${
                      isFeatured
                        ? "border-orange bg-navy text-cream shadow-[0_24px_60px_rgba(14,33,71,0.22)]"
                        : "border-ink/10 bg-white text-ink"
                    }`}
                  >
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                        {offer.badge}
                      </span>
                      <h3
                        className={`mt-2 font-serif text-3xl ${
                          isFeatured ? "text-white" : "text-navy"
                        }`}
                      >
                        {offer.name}
                      </h3>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          isFeatured ? "text-cream/70" : "text-ink/60"
                        }`}
                      >
                        {offer.target}
                      </p>
                      <p
                        className={`mt-4 text-sm leading-relaxed ${
                          isFeatured ? "text-cream/85" : "text-ink/80"
                        }`}
                      >
                        {offer.summary}
                      </p>

                      <ul
                        className={`mt-6 space-y-2.5 border-t pt-5 text-sm ${
                          isFeatured
                            ? "border-white/15 text-cream/90"
                            : "border-ink/10 text-ink/85"
                        }`}
                      >
                        {offer.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-orange" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2.5">
                      <Link
                        href={`/contact?pole=medias&offre=${encodeURIComponent(`KDS Medias — ${offer.name}`)}`}
                        className={`px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] ${
                          isFeatured
                            ? "bg-orange text-white"
                            : "bg-navy text-cream hover:bg-orange"
                        }`}
                      >
                        Demander un devis
                      </Link>
                      <a
                        href={whatsappQuoteFor(`KDS Medias — ${offer.name}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`border px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] ${
                          isFeatured
                            ? "border-white/30 text-cream hover:border-orange"
                            : "border-navy/25 text-navy hover:border-orange hover:text-orange"
                        }`}
                      >
                        WhatsApp
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

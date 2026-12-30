import type { Metadata } from "next";
import Link from "next/link";
import { filieres, schoolFormats, site, whatsappFor } from "@/lib/content";
import { Gallery } from "@/components/gallery";
import { Reveal } from "@/components/reveal";
import { DEFAULT_OG_IMAGES, PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "KDS School — 7 Formations Certifiées",
  description:
    "7 formations pratiques à Porto-Novo : photo, vidéo, drone, graphisme, web, community management, bourses Women Empowerment et Imolè Kids (10–17 ans).",
  keywords: [...PAGE_KEYWORDS.school],
  alternates: {
    canonical: "/kds-school",
  },
  openGraph: {
    title: "KDS School — 7 Formations Certifiées | Kovart Digital (KDS)",
    description:
      "7 formations pratiques à Porto-Novo : photo, vidéo, drone, graphisme, web, community management, bourses Women Empowerment et Imolè Kids (10–17 ans).",
    url: `${SITE_URL}/kds-school`,
    type: "website",
    locale: "fr_FR",
    siteName: "Kovart Digital School",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "KDS School — 7 Formations Certifiées | Kovart Digital (KDS)",
    description:
      "7 formations pratiques à Porto-Novo : photo, vidéo, drone, graphisme, web, community management, bourses Women Empowerment et Imolè Kids (10–17 ans).",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

const coursesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Filières certifiées de Kovart Digital School (KDS)",
  url: `${SITE_URL}/kds-school`,
  itemListElement: filieres.map((f, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Course",
      name: f.title,
      description: f.text,
      provider: {
        "@type": "EducationalOrganization",
        name: site.name,
        sameAs: SITE_URL,
      },
      coursePrerequisites: "Aucune expérience préalable requise",
      inLanguage: "fr",
    },
  })),
};

export default function KdsSchoolPage() {
  return (
    <main id="contenu">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesJsonLd) }}
      />
      {/* HERO KDS SCHOOL */}
      <section className="bg-navy pt-28 pb-16 text-cream lg:pt-36 lg:pb-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="hero-line text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              Pôle Formation · Kovart Digital School
            </p>
            <h1
              className="hero-line mt-4 font-serif text-[clamp(2.5rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.035em] text-white"
              style={{ animationDelay: "0.08s" }}
            >
              Apprendre un métier créatif en pratiquant.
            </h1>
            <p
              className="hero-line mt-6 max-w-2xl text-base leading-relaxed text-cream/80 md:text-lg"
              style={{ animationDelay: "0.18s" }}
            >
              Installée à Porto-Novo (Quartier Houinvié, en face de l’EPP Houinvié-Djassin),{" "}
              <strong>Kovart Digital School</strong> forme les jeunes, les bacheliers, les
              passionnés et les professionnels aux métiers de l’image et du numérique avec un
              encadrement de terrain.
            </p>
            <div
              className="hero-line mt-8 flex flex-wrap gap-3.5"
              style={{ animationDelay: "0.28s" }}
            >
              <Link
                href="/contact?pole=school"
                className="shine bg-orange px-6 py-3.5 text-sm font-semibold text-white"
              >
                Se préinscrire en ligne
              </Link>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:border-orange"
              >
                Poser une question WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-visual lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-white p-2.5 shadow-xl">
              <img
                src="/images/salle.jpg"
                alt="Salle de cours Kovart Digital School à Houinvié"
                className="block h-auto w-full rounded-xl"
              />
              <figcaption className="px-2 pt-3 pb-1 text-xs font-semibold text-navy">
                Séance pratique en salle à Kovart Digital School — Houinvié, Porto-Novo.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* LES 7 FILIÈRES DÉTAILLÉES */}
      <section id="filieres" className="bg-paper px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              01 — Nos 7 Filières Ouvertes
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-[-0.03em] text-navy md:text-6xl">
              Sept métiers d’avenir.
            </h2>
            <p className="mt-4 text-ink/75">
              Chaque parcours associe maîtrise des outils professionnels, exercices en
              situation réelle, projets encadrés et accompagnement vers l’insertion.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {filieres.map((item, idx) => (
              <Reveal
                key={item.num}
                delay={(idx % 2) * 80}
                className={idx === 6 ? "md:col-span-2" : ""}
              >
                <article className="flex h-full flex-col justify-between border border-ink/10 bg-white p-7 shadow-sm">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-3xl text-orange">{item.num}</span>
                      <span className="bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                        Formation certifiée
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl text-navy">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink/80">{item.text}</p>

                    <ul className="mt-5 grid gap-2 border-t border-ink/10 pt-4 text-sm text-ink/80 sm:grid-cols-2">
                      {item.modules.map((mod) => (
                        <li key={mod} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 bg-orange" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={`/contact?pole=school&offre=${encodeURIComponent(item.title)}`}
                      className="bg-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-orange"
                    >
                      S’inscrire
                    </Link>
                    <a
                      href={whatsappFor(item.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-navy/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:border-orange hover:text-orange"
                    >
                      Poser une question
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOCUS WOMEN EMPOWERMENT & IMOLE KIDS */}
      <section className="bg-navy px-4 py-16 text-cream sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-2">
          <Reveal>
            <article className="flex h-full flex-col justify-between border border-orange/50 bg-white/5 p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                  Programme de Bourses Annuel
                </p>
                <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
                  Women Empowerment : 10 bourses gratuites chaque année
                </h2>
                <p className="mt-4 leading-relaxed text-cream/85">
                  Initié par <strong>Koudousse Moustapha</strong> pour renforcer la place des
                  femmes dans les métiers techniques et créatifs du cinéma et de
                  l’audiovisuel, ce programme offre chaque année une formation gratuite à{" "}
                  <strong>dix jeunes femmes défavorisées</strong> dans trois spécialisations :
                </p>
                <ul className="mt-5 space-y-2 text-sm text-white">
                  <li className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-orange" /> Photographie professionnelle
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-orange" /> Vidéographie (cadrage & montage)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-orange" /> Graphisme design
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/contact?pole=school&offre=Programme%20Bourses%20Women%20Empowerment"
                  className="inline-block bg-orange px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white"
                >
                  Candidater / Se renseigner
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="flex h-full flex-col justify-between border border-white/15 bg-white/5 p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                  Jeunesse & Vacances Créatives
                </p>
                <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
                  Imolè Kids & Formats sur mesure
                </h2>
                <p className="mt-4 leading-relaxed text-cream/85">
                  Chaque été, le programme <strong>Imolè Kids</strong> initie les enfants et
                  adolescents (10 à 17 ans) aux outils créatifs et numériques, enrichi par des
                  sorties pédagogiques et touristiques encadrées.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {schoolFormats.slice(0, 4).map((fmt) => (
                    <div key={fmt.title} className="border border-white/10 bg-navy/60 p-3.5">
                      <p className="font-serif text-base text-white">{fmt.title}</p>
                      <p className="mt-1 text-xs text-cream/70">{fmt.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8">
                <Link
                  href="/actualites"
                  className="inline-block border border-white/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:border-orange"
                >
                  Voir le calendrier des activités KDS →
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* GALERIE DE L'ÉCOLE */}
      <section className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              02 — Vie Académique
            </p>
            <h2 className="mt-3 font-serif text-4xl text-navy md:text-5xl">
              En salle, en atelier et en soutenance.
            </h2>
          </Reveal>
          <Gallery />
        </div>
      </section>
    </main>
  );
}

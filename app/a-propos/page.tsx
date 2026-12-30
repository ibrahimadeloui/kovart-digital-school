import type { Metadata } from "next";
import Link from "next/link";
import { ceoBio, poles, site } from "@/lib/content";
import { UncroppedStageImage } from "@/components/full-image";
import { Reveal } from "@/components/reveal";
import { DEFAULT_OG_IMAGES, PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "À propos de KDS & Koudousse Moustapha",
  description:
    "Fondée en 2021 à Porto-Novo par Koudousse Moustapha (Lauréat UE 2022, Prix François Sergy 2023), KDS réunit Studios, School et Medias au Bénin.",
  keywords: [...PAGE_KEYWORDS.aPropos],
  alternates: {
    canonical: "/a-propos",
  },
  openGraph: {
    title: "À propos de KDS & Koudousse Moustapha | Kovart Digital (KDS)",
    description:
      "Fondée en 2021 à Porto-Novo par Koudousse Moustapha (Lauréat UE 2022, Prix François Sergy 2023), KDS réunit Studios, School et Medias au Bénin.",
    url: `${SITE_URL}/a-propos`,
    type: "profile",
    locale: "fr_FR",
    siteName: "Kovart Digital School",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "À propos de KDS & Koudousse Moustapha | Kovart Digital (KDS)",
    description:
      "Fondée en 2021 à Porto-Novo par Koudousse Moustapha (Lauréat UE 2022, Prix François Sergy 2023), KDS réunit Studios, School et Medias au Bénin.",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

const kdsValues = [
  {
    num: "01",
    title: "Exigence & Qualité Visuelle",
    text: "Chaque image, chaque film et chaque support graphique est conçu selon des standards professionnels capables de rivaliser à l’échelle internationale.",
  },
  {
    num: "02",
    title: "Pédagogie par la Pratique",
    text: "À KDS School, l’apprentissage se fait les outils en main, en salle, en studio et sur le terrain, au contact direct de projets réels.",
  },
  {
    num: "03",
    title: "Innovation & Technologie",
    text: "Maîtrise des optiques professionnelles, de l’éclairage studio déporté, des drones stabilisés DJI & FPV et des plateformes digitales modernes.",
  },
  {
    num: "04",
    title: "Impact Social & Inclusion",
    text: "À travers les bourses Women Empowerment et le programme jeunesse Imole Kids, KDS ouvre les métiers créatifs à toute une génération.",
  },
] as const;

const poleImages: Record<string, string> = {
  "kds-studios": "/images/studios/wt-drone-tata-somba.jpg",
  "kds-school": "/images/salle.jpg",
  "kds-medias": "/images/studios/wt-beninbee-finale.jpg",
};

export default function AProposPage() {
  return (
    <main id="contenu">
      {/* 1. HERO INSTITUTIONNEL : KOVART DIGITAL (KDS) EN PREMIER */}
      <section className="overflow-hidden bg-navy pt-24 pb-16 text-cream sm:pt-28 lg:pt-36 lg:pb-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="hero-line inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
              <span>À propos de l’entreprise · Porto-Novo, Bénin</span>
            </p>

            <h1
              className="hero-line mt-5 font-serif text-[clamp(2.3rem,5.5vw,4.8rem)] leading-[0.96] tracking-[-0.035em] text-white"
              style={{ animationDelay: "0.08s" }}
            >
              Kovart Digital{" "}
              <span className="text-orange italic">(KDS)</span>, créateur de valeur par
              l’image et la compétence.
            </h1>

            {/* Phrase officielle ramenée de l'accueil vers À propos comme demandé */}
            <p
              className="hero-line mt-6 rounded-2xl border-l-4 border-orange bg-white/10 p-5 text-base leading-relaxed text-white backdrop-blur-sm md:text-lg"
              style={{ animationDelay: "0.18s" }}
            >
              Fondée en 2021 par <strong>Koudousse Moustapha</strong>,{" "}
              <strong>KOVART DIGITAL (KDS)</strong> réunit un studio de production
              audiovisuelle & drone (<strong>KDS Studios</strong>), un centre de formation
              certifié (<strong>KDS School</strong>) et une agence digitale (
              <strong>KDS Medias</strong>).
            </p>

            <p
              className="hero-line mt-5 text-sm leading-relaxed text-cream/80 sm:text-base"
              style={{ animationDelay: "0.28s" }}
            >
              Implantée à Porto-Novo (Quartier Houinvié, maison R+1 grise et blanche en face de
              l’EPP Houinvié-Djassin), KDS accompagne les entreprises, les institutions, les
              ONG et les particuliers dans la valorisation de leur image tout en formant la
              nouvelle génération de professionnels des métiers créatifs et numériques.
            </p>

            <div
              className="hero-line mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: "0.38s" }}
            >
              <Link
                href="/realisations"
                className="shine rounded-xl bg-orange px-6 py-3.5 text-center text-sm font-semibold text-white"
              >
                Voir le portfolio de KDS →
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-center text-sm font-semibold text-white hover:border-orange"
              >
                Nous contacter
              </Link>
            </div>
          </div>

          {/* Photo Campus & Équipe KDS affichée en entier avec coins arrondis */}
          <div className="hero-visual space-y-4 lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-white p-2.5 shadow-2xl">
              <img
                src="/images/salle.jpg"
                alt="Campus et salle de formation de Kovart Digital à Houinvié, Porto-Novo"
                className="block h-auto w-full rounded-xl"
              />
              <figcaption className="px-2 pt-3 pb-1 text-xs font-semibold text-navy sm:text-sm">
                Le siège et campus Kovart Digital au quartier Houinvié, à Porto-Novo.
              </figcaption>
            </figure>

            <div className="grid grid-cols-3 gap-3">
              {[
                ["2021", "Année de création"],
                ["3 Pôles", "Studios · School · Medias"],
                ["7 Filières", "Formations certifiées"],
              ].map(([big, sub]) => (
                <div
                  key={big}
                  className="rounded-2xl border border-white/15 bg-white/5 p-3.5 text-center sm:p-4"
                >
                  <p className="font-serif text-xl text-orange sm:text-2xl">{big}</p>
                  <p className="mt-0.5 text-[11px] text-cream/75 sm:text-xs">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. MISSION, VISION, POSITIONNEMENT & VALEURS DE KDS */}
      <section className="border-b border-ink/10 bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              01 — ADN & Vision d’Entreprise
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-navy sm:text-5xl">
              Pourquoi Kovart Digital existe.
            </h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              Notre ambition est de faire de la créativité un levier concret de visibilité
              commerciale pour les organisations et un tremplin d’insertion professionnelle
              durable pour la jeunesse béninoise et africaine.
            </p>
          </Reveal>

          {/* Mission / Vision / Positionnement */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-orange">
                  Notre Mission
                </span>
                <p className="mt-4 text-base leading-relaxed text-navy">{site.mission}</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="h-full rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-orange">
                  Notre Vision
                </span>
                <p className="mt-4 text-base leading-relaxed text-navy">{site.vision}</p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="h-full rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-orange">
                  Notre Positionnement
                </span>
                <p className="mt-4 text-base leading-relaxed text-navy">{site.positioning}</p>
              </div>
            </Reveal>
          </div>

          {/* Les 4 Valeurs Piliers de KDS */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {kdsValues.map((val, idx) => (
              <Reveal key={val.num} delay={idx * 70}>
                <article className="h-full rounded-2xl border border-ink/10 bg-paper p-6">
                  <span className="font-serif text-3xl text-orange">{val.num}</span>
                  <h3 className="mt-2 font-serif text-xl text-navy">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{val.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LES TROIS PÔLES COMPLÉMENTAIRES DE KOVART DIGITAL */}
      <section className="bg-paper px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              02 — Organisation de KDS
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-navy sm:text-5xl">
              Trois pôles complémentaires au service de vos projets.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {poles.map((pole, idx) => (
              <Reveal key={pole.slug} delay={idx * 90}>
                <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-ink/10 bg-white p-5 shadow-sm sm:p-6">
                  <div>
                    <UncroppedStageImage
                      src={poleImages[pole.slug] ?? "/images/salle.jpg"}
                      alt={pole.name}
                      className="mb-5 w-full rounded-xl"
                      imgClassName="rounded-xl"
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl text-orange">{pole.num}</span>
                      <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                        {pole.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl text-navy">{pole.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/75">{pole.summary}</p>
                    <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4 text-xs font-medium text-navy">
                      {pole.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={pole.href}
                    className="mt-6 inline-flex items-center justify-between rounded-xl bg-navy px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-orange"
                  >
                    <span>{pole.cta}</span>
                    <span>→</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Galerie rapide de la vie d'entreprise KDS en entier */}
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                src: "/images/studios/gnsd-photo-famille-studio.jpg",
                cap: "Le studio KDS en configuration prise de vue officielle",
              },
              {
                src: "/images/atelier.jpg",
                cap: "Maîtrise du matériel optique professionnel en atelier",
              },
              {
                src: "/images/promotion.jpg",
                cap: "Promotions certifiées par Kovart Digital School",
              },
            ].map((item, idx) => (
              <Reveal key={item.src} delay={idx * 80}>
                <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-white p-3 shadow-sm">
                  <UncroppedStageImage
                    src={item.src}
                    alt={item.cap}
                    className="w-full rounded-xl"
                    imgClassName="rounded-xl"
                  />
                  <figcaption className="px-2 pt-3 pb-1 text-xs font-medium text-navy">
                    {item.cap}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LE FONDATEUR & PROMOTEUR : KOUDOUSSE MOUSTAPHA (APRÈS KDS) */}
      <section
        id="promoteur"
        className="border-t border-ink/10 bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px]">
          {/* En-tête & Nouveau Portrait Officiel Affiché 100% En Entier */}
          <div className="grid items-center gap-10 rounded-3xl bg-navy p-6 text-cream shadow-2xl sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-md overflow-hidden rounded-2xl border-2 border-orange/80 bg-white p-3 shadow-2xl">
                <img
                  src={ceoBio.portraitSrc}
                  alt={ceoBio.portraitAlt}
                  className="block h-auto w-full rounded-xl"
                />
                <figcaption className="px-2 pt-3 pb-1 text-navy">
                  <p className="font-serif text-xl font-semibold">Koudousse Moustapha</p>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                    Fondateur & PDG — Kovart Digital Studios & School
                  </p>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
                03 — Le Fondateur & Promoteur
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-5xl">
                Koudousse Moustapha
              </h2>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream/85 sm:text-sm">
                {ceoBio.titles.join("  |  ")}
              </p>
              <span className="mt-5 block h-[3px] w-16 rounded-full bg-orange" />
              <p className="mt-5 text-base leading-relaxed text-cream/85 md:text-lg">
                {ceoBio.intro}
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                    Distinction 2022
                  </p>
                  <p className="mt-1 font-serif text-base text-white sm:text-lg">
                    Lauréat du Prix du Meilleur Photographe — Union européenne au Bénin
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                    Distinction Internationale 2023
                  </p>
                  <p className="mt-1 font-serif text-base text-white sm:text-lg">
                    Lauréat du Prix François Sergy en Photojournalisme
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Repères chronologiques */}
          <div className="mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Jalons clés du parcours
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ceoBio.milestones.map((item, idx) => (
                <Reveal key={item.year} delay={idx * 60}>
                  <article className="h-full rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
                    <span className="font-serif text-3xl text-orange">{item.year}</span>
                    <h3 className="mt-2 font-serif text-lg text-navy sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink/75 sm:text-sm">
                      {item.detail}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Biographie intégrale + Photos en situation affichées en entier */}
          <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <Reveal>
                <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-white p-3 shadow-sm">
                  <img
                    src={ceoBio.actionSrc}
                    alt={ceoBio.actionAlt}
                    className="block h-auto w-full rounded-xl"
                  />
                  <figcaption className="px-2 pt-2.5 pb-1 text-xs font-medium text-navy">
                    Koudousse Moustapha lors d’un cours pratique à Kovart Digital School.
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={90}>
                <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-white p-3 shadow-sm">
                  <img
                    src={ceoBio.duoSrc}
                    alt={ceoBio.duoAlt}
                    className="block h-auto w-full rounded-xl"
                  />
                  <figcaption className="px-2 pt-2.5 pb-1 text-xs font-medium text-navy">
                    Rencontres professionnelles & masterclass au studio KDS à Porto-Novo.
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={140}>
                <div className="rounded-2xl border border-ink/10 bg-navy p-6 text-cream">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                    Collaborations & Références
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
                    {ceoBio.partners.map((partner) => (
                      <li key={partner} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                        <span>{partner}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </aside>

            <div className="space-y-10 lg:col-span-8">
              {ceoBio.chapters.map((chapter) => (
                <Reveal key={chapter.heading}>
                  <article className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                      {chapter.eyebrow}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-tight text-navy sm:text-3xl">
                      {chapter.heading}
                    </h3>
                    <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/85 sm:text-base md:text-lg">
                      {chapter.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}

              <Reveal>
                <blockquote className="rounded-2xl border-l-4 border-orange bg-navy p-7 text-cream shadow-lg sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                    Conviction & Héritage
                  </p>
                  <p className="mt-4 font-serif text-xl leading-snug text-white italic sm:text-2xl md:text-3xl">
                    « {ceoBio.signatureQuote} »
                  </p>
                  <footer className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-cream/75 sm:text-sm">
                    — Koudousse Moustapha, Fondateur de Kovart Digital Studios & School
                  </footer>
                </blockquote>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

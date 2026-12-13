import type { Metadata } from "next";
import Link from "next/link";
import { ceoBio, poles, site } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "À propos & Biographie de Koudousse Moustapha (PDG) | Kovart Digital",
  description:
    "Découvrez l’histoire de Kovart Digital Studios et la biographie officielle de son fondateur et PDG Koudousse Moustapha : entrepreneur, photographe primé, producteur audiovisuel, télépilote de drone et promoteur de Kovart Digital School.",
};

export default function AProposPage() {
  return (
    <main id="contenu">
      {/* HERO À PROPOS & FONDATEUR */}
      <section className="overflow-hidden bg-navy pt-28 pb-16 text-cream lg:pt-36 lg:pb-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="hero-line text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              À propos · Kovart Digital Studios & School
            </p>
            <h1
              className="hero-line mt-4 font-serif text-[clamp(2.5rem,6vw,5.2rem)] leading-[0.95] tracking-[-0.035em] text-white"
              style={{ animationDelay: "0.08s" }}
            >
              Koudousse Moustapha
            </h1>
            <p
              className="hero-line mt-4 text-sm font-semibold uppercase tracking-[0.15em] text-cream/85 sm:text-base"
              style={{ animationDelay: "0.16s" }}
            >
              {ceoBio.titles.join("  |  ")}
            </p>
            <span
              className="hero-line mt-6 block h-[3px] w-20 bg-orange"
              style={{ animationDelay: "0.24s" }}
            />
            <p
              className="hero-line mt-6 max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg"
              style={{ animationDelay: "0.32s" }}
            >
              {ceoBio.intro}
            </p>

            {/* Distinctions rapides */}
            <div
              className="hero-line mt-8 grid gap-3 sm:grid-cols-2"
              style={{ animationDelay: "0.42s" }}
            >
              <div className="border border-white/15 bg-white/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Distinction 2022
                </p>
                <p className="mt-1 font-serif text-lg text-white">
                  Lauréat du Prix du Meilleur Photographe — Union européenne au Bénin
                </p>
              </div>
              <div className="border border-white/15 bg-white/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Distinction Internationale 2023
                </p>
                <p className="mt-1 font-serif text-lg text-white">
                  Lauréat du Prix François Sergy en Photojournalisme
                </p>
              </div>
            </div>
          </div>

          {/* PHOTO DE RÉFÉRENCE DU PDG */}
          <div className="hero-visual lg:col-span-5">
            <figure className="relative mx-auto max-w-md border-2 border-orange/80 bg-white p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
              <div className="overflow-hidden bg-navy">
                <img
                  src={ceoBio.portraitSrc}
                  alt={ceoBio.portraitAlt}
                  className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-103"
                />
              </div>
              <figcaption className="bg-white px-4 py-3.5 text-navy">
                <p className="font-serif text-xl font-semibold">Koudousse Moustapha</p>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-orange">
                  Fondateur & PDG — Kovart Digital Studios & School
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* REPÈRES CHRONOLOGIQUES DU PARCOURS */}
      <section className="border-b border-ink/10 bg-cream px-4 py-12 sm:px-6 md:px-8 lg:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
            Repères clés du parcours
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ceoBio.milestones.map((item, idx) => (
              <Reveal key={item.year} delay={idx * 65}>
                <article className="h-full border border-ink/10 bg-white p-5">
                  <span className="font-serif text-3xl text-orange">{item.year}</span>
                  <h2 className="mt-2 font-serif text-xl text-navy">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BIOGRAPHIE INTÉGRALE DU PDG */}
      <section className="bg-paper px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 lg:grid-cols-12">
          {/* Colonne latérale sticky avec photos en action & collaborations */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <Reveal>
              <figure className="border border-ink/10 bg-white p-2 shadow-sm">
                <img
                  src={ceoBio.actionSrc}
                  alt={ceoBio.actionAlt}
                  className="w-full object-cover"
                />
                <figcaption className="px-3 py-2.5 text-xs font-medium text-navy">
                  Koudousse Moustapha lors d’un cours pratique à Kovart Digital School (Houinvié).
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={90}>
              <figure className="border border-ink/10 bg-white p-2 shadow-sm">
                <img
                  src={ceoBio.duoSrc}
                  alt={ceoBio.duoAlt}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <figcaption className="px-3 py-2.5 text-xs font-medium text-navy">
                  Rencontres professionnelles & masterclass au studio KDS à Porto-Novo.
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={140}>
              <div className="border border-ink/10 bg-navy p-6 text-cream">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                  Collaborations & Références
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
                  {ceoBio.partners.map((partner) => (
                    <li key={partner} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 bg-orange" />
                      <span>{partner}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>

          {/* Corps éditorial des 4 chapitres */}
          <div className="space-y-14 lg:col-span-8">
            {ceoBio.chapters.map((chapter) => (
              <Reveal key={chapter.heading}>
                <article className="border-b border-ink/10 pb-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                    {chapter.eyebrow}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl leading-tight text-navy sm:text-4xl">
                    {chapter.heading}
                  </h2>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/85 md:text-lg">
                    {chapter.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}

            {/* Citation signature finale en exergue */}
            <Reveal>
              <blockquote className="border-l-4 border-orange bg-navy p-7 text-cream shadow-lg sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                  Conviction & Héritage
                </p>
                <p className="mt-4 font-serif text-2xl leading-snug text-white italic sm:text-3xl">
                  « {ceoBio.signatureQuote} »
                </p>
                <footer className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-cream/75">
                  — Koudousse Moustapha, Fondateur de Kovart Digital Studios & School
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRÉSENTATION OFFICIELLE DE KOVART DIGITAL STUDIOS & SES 3 PÔLES */}
      <section className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                L’écosystème Kovart Digital (Créé en {site.founded})
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-navy md:text-5xl">
                Trois pôles complémentaires à Porto-Novo.
              </h2>
              <p className="mt-5 leading-relaxed text-ink/80">
                <strong>KOVART DIGITAL STUDIOS (KDS)</strong> accompagne les entreprises, les
                institutions, les organisations et les particuliers dans leurs besoins en
                production audiovisuelle, communication digitale et développement de
                compétences numériques.
              </p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              <Reveal>
                <div className="h-full border border-ink/10 bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                    Notre Mission
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">{site.mission}</p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className="h-full border border-ink/10 bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                    Notre Vision
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">{site.vision}</p>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className="h-full border border-ink/10 bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                    Positionnement
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">{site.positioning}</p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {poles.map((pole, idx) => (
              <Reveal key={pole.slug} delay={idx * 90}>
                <article className="flex h-full flex-col justify-between border border-ink/10 bg-white p-7">
                  <div>
                    <span className="font-serif text-2xl text-orange">{pole.num}</span>
                    <h3 className="mt-2 font-serif text-3xl text-navy">{pole.name}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-orange">
                      {pole.tag}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-ink/75">{pole.summary}</p>
                  </div>
                  <Link
                    href={pole.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange"
                  >
                    {pole.cta} →
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

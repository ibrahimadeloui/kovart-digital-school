import Link from "next/link";
import {
  ceoBio,
  kdsActivities,
  packsPhares,
  site,
  whatsappQuoteFor,
} from "@/lib/content";
import { AnimatedCounter } from "@/components/animated-counter";
import { Gallery } from "@/components/gallery";
import {
  HomeHeroCinema,
  HomeStudiosShowreelSection,
  InteractiveFilieresExplorer,
  SpotlightPolesGrid,
} from "@/components/home-interactive";
import { ImageRail } from "@/components/image-rail";
import { Reveal } from "@/components/reveal";

const ticker = [
  "KDS Studios",
  "KDS School",
  "KDS Medias",
  "Drone Stabilisé & FPV",
  "Photographie Pro",
  "Production Vidéo",
  "Design Graphique",
  "Développement Web",
  "Community Management",
];

const stats = [
  { end: 2021, suffix: "", label: "Fondation à Porto-Novo" },
  { end: 7, suffix: "", label: "Filières certifiées KDS School" },
  { end: 500, suffix: "+", label: "Reportages & productions réalisés" },
  { end: 10, suffix: "/an", label: "Bourses Women Empowerment" },
] as const;

export function HomePage() {
  const recentActivities = kdsActivities.slice(0, 4);

  return (
    <>
      {/* 1. PRO INTERACTIVE 3D HERO */}
      <HomeHeroCinema />

      {/* 2. KINETIC TICKER */}
      <div className="overflow-hidden border-y border-ink/10 bg-cream py-4">
        <div className="ticker" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {ticker.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center px-4 font-serif text-xl text-navy sm:px-5 sm:text-2xl"
                >
                  {item}
                  <span className="ml-4 text-orange sm:ml-5">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. ANIMATED SCROLL COUNTERS */}
      <section className="border-b border-ink/10 bg-white px-4 py-10 sm:px-6 md:px-8 lg:py-14">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 75}>
              <div className="border-l-2 border-orange pl-4 sm:pl-6">
                <p className="font-serif text-4xl text-navy sm:text-5xl">
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-ink/65">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. LES 3 PÔLES COMPLÉMENTAIRES (MAGNETIC SPOTLIGHT CARDS) */}
      <section id="poles" className="px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              01 — L’écosystème Kovart Digital
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-navy md:text-6xl">
              Production, formation et visibilité sous un même toit.
            </h2>
          </Reveal>

          <SpotlightPolesGrid />
        </div>
      </section>

      {/* 5. SHOWREEL PARALLAX KDS STUDIOS (WETRANSFER MASTERPIECES) */}
      <HomeStudiosShowreelSection />

      {/* 6. LE FONDATEUR & PDG : KOUDOUSSE MOUSTAPHA */}
      <section id="fondateur" className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full border-2 border-orange/60"
              />
              <figure className="relative border-2 border-navy bg-white p-2.5 shadow-[0_24px_60px_rgba(14,33,71,0.16)]">
                <div className="overflow-hidden bg-navy">
                  <img
                    src={ceoBio.portraitSrc}
                    alt={ceoBio.portraitAlt}
                    className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <figcaption className="px-3 py-3 text-navy">
                  <p className="font-serif text-xl font-semibold">{ceoBio.name}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                    Fondateur de Kovart Digital Studios · Promoteur de KDS School
                  </p>
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              03 — Vision & Leadership
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-navy md:text-6xl">
              Koudousse Moustapha, de la passion à la transmission.
            </h2>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-navy/75">
              {ceoBio.titles.join(" · ")}
            </p>
            <p className="mt-5 text-base leading-relaxed text-ink/85 md:text-lg">
              {ceoBio.intro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              Lauréat du{" "}
              <strong>
                Prix du meilleur photographe de l’Union européenne au Bénin (2022)
              </strong>{" "}
              et du <strong>Prix international François Sergy (2023)</strong> en
              photojournalisme, il a initié le programme de bourses{" "}
              <strong>Women Empowerment</strong> (10 jeunes femmes formées gratuitement chaque
              année en photographie, vidéographie et graphisme design).
            </p>

            <blockquote className="mt-6 border-l-4 border-orange bg-white p-5 font-serif text-lg text-navy italic shadow-sm">
              « Une passion peut devenir un métier, un métier peut devenir une entreprise et
              une entreprise peut devenir le point de départ d’une industrie. »
            </blockquote>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                href="/a-propos"
                className="shine bg-navy px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-orange"
              >
                Lire la biographie complète →
              </Link>
              <Link
                href="/kds-school"
                className="border border-navy/25 px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-orange hover:text-orange"
              >
                Programme Women Empowerment
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. LES 7 FILIÈRES INTERACTIVES KDS SCHOOL */}
      <section id="filieres" className="bg-paper px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                04 — Kovart Digital School
              </p>
              <h2 className="mt-4 max-w-[15ch] font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-navy md:text-6xl">
                Sept filières interactives pour bâtir votre métier.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={80}>
              <p className="max-w-md text-ink/75">
                Survolez ou sélectionnez une filière pour explorer ses modules pratiques et un
                aperçu concret de nos productions à Porto-Novo.
              </p>
            </Reveal>
          </div>

          <InteractiveFilieresExplorer />
        </div>
      </section>

      {/* 8. LES 6 PACKS COMMERCIAUX PHARES */}
      <section className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              05 — Nos Offres Phares
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-[-0.03em] text-navy md:text-6xl">
              Six solutions clés en main.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packsPhares.map((pack, idx) => (
              <Reveal key={pack.num} delay={(idx % 3) * 75}>
                <article className="group flex h-full flex-col justify-between border border-ink/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/60 hover:shadow-[0_22px_50px_rgba(14,33,71,0.1)]">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em]">
                      <span className="text-orange">{pack.pole}</span>
                      <span className="font-serif text-xl text-navy">{pack.num}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl text-navy transition-colors group-hover:text-orange">
                      {pack.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/75">
                      {pack.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                    <Link
                      href={`/contact?pole=studios&offre=${encodeURIComponent(pack.title)}`}
                      className="text-xs font-semibold uppercase tracking-[0.15em] text-navy hover:text-orange"
                    >
                      Demander un devis →
                    </Link>
                    <a
                      href={whatsappQuoteFor(pack.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-orange hover:underline"
                    >
                      WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. RAIL D'IMAGES EN MOUVEMENT */}
      <section className="bg-paper py-12 lg:py-16" aria-label="Images de l’école et du studio">
        <div className="mx-auto mb-6 flex max-w-[1440px] items-end justify-between gap-4 px-4 sm:px-6 md:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              En mouvement
            </p>
            <h2 className="mt-2 font-serif text-3xl text-navy md:text-5xl">
              La vie à Kovart Digital School.
            </h2>
          </div>
        </div>
        <ImageRail />
      </section>

      {/* 10. ACTIVITÉS RÉCENTES 2024-2025 */}
      <section className="bg-sand px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                06 — Temps Forts 2024 & 2025
              </p>
              <h2 className="mt-2 font-serif text-4xl text-navy md:text-5xl">
                Une vie académique et sociale intense.
              </h2>
            </Reveal>
            <Link
              href="/actualites"
              className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange"
            >
              Voir les 20 activités documentées →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recentActivities.map((act, idx) => (
              <Reveal key={`${act.year}-${act.num}`} delay={idx * 70}>
                <article className="flex h-full flex-col justify-between border border-ink/10 bg-white p-5 transition-transform duration-500 hover:-translate-y-1.5">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                      {act.date}
                    </span>
                    <h3 className="mt-2 font-serif text-xl text-navy">{act.title}</h3>
                    <p className="mt-2 text-xs text-ink/70">Public : {act.audience}</p>
                  </div>
                  <p className="mt-4 border-t border-ink/10 pt-3 text-xs font-semibold text-navy">
                    {act.tag}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. GALERIE */}
      <section id="galerie" className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mb-10 md:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              07 — Galerie Campus
            </p>
            <h2 className="mt-4 max-w-[18ch] font-serif text-4xl tracking-[-0.03em] text-navy md:text-6xl">
              La maison, les cours, les reportages et promotions.
            </h2>
          </Reveal>
          <Gallery />
        </div>
      </section>

      {/* 12. CONTACT RAPIDE */}
      <section id="contact" className="bg-navy px-4 py-16 text-cream sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
            08 — Contact & Devis
          </p>
          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="max-w-[13ch] font-serif text-[clamp(2.5rem,6.5vw,5.2rem)] leading-[0.95] tracking-[-0.03em] text-white">
                Un projet ou une inscription ?
              </h2>
              <a
                href={`tel:${site.phoneTel}`}
                className="mt-7 block font-serif text-[clamp(2.2rem,5.5vw,4.4rem)] tracking-tight text-white hover:text-orange"
              >
                {site.phoneDisplay}
              </a>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="shine bg-orange px-6 py-3.5 text-sm font-semibold text-white"
                >
                  Demander un devis / S’inscrire
                </Link>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:border-orange"
                >
                  WhatsApp direct
                </a>
                <a
                  href={site.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/20 px-6 py-3.5 text-sm font-semibold text-cream/85 hover:border-white"
                >
                  Itinéraire Google Maps
                </a>
              </div>
            </div>
            <address className="border border-white/15 bg-white/5 p-6 not-italic sm:p-8 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                Siège & Campus
              </p>
              <p className="mt-4 font-serif text-3xl leading-snug text-white">
                {site.address[0]}
              </p>
              <p className="mt-3 leading-relaxed text-cream/75">
                {site.address[1]}
                <br />
                {site.address[2]}
              </p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-orange">
                KDS Studios · KDS School · KDS Medias
              </p>
            </address>
          </div>
        </div>
      </section>
    </>
  );
}

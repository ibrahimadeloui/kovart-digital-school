import Link from "next/link";
import {
  ceoBio,
  kdsActivities,
  packsPhares,
  site,
  whatsappQuoteFor,
} from "@/lib/content";
import { AnimatedCounter } from "@/components/animated-counter";
import { UncroppedStageImage } from "@/components/full-image";
import { Gallery } from "@/components/gallery";
import {
  HomeHeroCinema,
  HomePortfolioSpotlightSection,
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
  { end: 2021, suffix: "", label: "Création à Porto-Novo" },
  { end: 7, suffix: "", label: "Filières certifiées KDS School" },
  { end: 500, suffix: "+", label: "Reportages & productions réalisés" },
  { end: 10, suffix: "/an", label: "Bourses Women Empowerment" },
] as const;

export function HomePage() {
  const recentActivities = kdsActivities.slice(0, 4);

  return (
    <>
      {/* 1. MOBILE-FIRST HERO WITH PORTFOLIO SPOTLIGHT */}
      <HomeHeroCinema />

      {/* 2. KINETIC TICKER */}
      <div className="overflow-hidden border-y border-ink/10 bg-cream py-3.5 sm:py-4">
        <div className="ticker" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {ticker.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center px-4 font-serif text-lg text-navy sm:px-5 sm:text-2xl"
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
                <p className="font-serif text-3xl text-navy sm:text-5xl">
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/65 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. PORTFOLIO EN PLEINE LUMIÈRE SUR L'ACCUEIL */}
      <HomePortfolioSpotlightSection />

      {/* 5. LES 3 PÔLES COMPLÉMENTAIRES */}
      <section id="poles" className="px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              02 — L’écosystème Kovart Digital
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl md:text-6xl">
              Production, formation et visibilité sous un même toit.
            </h2>
          </Reveal>

          <SpotlightPolesGrid />
        </div>
      </section>

      {/* 6. LES 7 FILIÈRES INTERACTIVES KDS SCHOOL */}
      <section id="filieres" className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                03 — Kovart Digital School
              </p>
              <h2 className="mt-3 max-w-[16ch] font-serif text-3xl leading-[1.06] tracking-[-0.03em] text-navy sm:text-5xl md:text-6xl">
                Sept filières pour bâtir votre métier.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={80}>
              <p className="max-w-md text-sm text-ink/75 sm:text-base">
                Sélectionnez une filière pour explorer ses modules pratiques et un aperçu de nos
                productions réalisées à Porto-Novo.
              </p>
            </Reveal>
          </div>

          <InteractiveFilieresExplorer />
        </div>
      </section>

      {/* 7. LES 6 PACKS COMMERCIAUX PHARES */}
      <section className="bg-paper px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              04 — Nos Offres Phares
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-[-0.03em] text-navy sm:text-5xl md:text-6xl">
              Six solutions clés en main.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packsPhares.map((pack, idx) => (
              <Reveal key={pack.num} delay={(idx % 3) * 75}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/60 hover:shadow-[0_22px_50px_rgba(14,33,71,0.1)]">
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

      {/* 8. À PROPOS DE KDS & DU FONDATEUR (APERÇU ÉQUILIBRÉ) */}
      <section id="fondateur" className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <figure className="mx-auto max-w-md overflow-hidden rounded-2xl border border-ink/10 bg-white p-3 shadow-[0_24px_60px_rgba(14,33,71,0.14)]">
              <img
                src={ceoBio.portraitSrc}
                alt={ceoBio.portraitAlt}
                className="block h-auto w-full rounded-xl"
              />
              <figcaption className="px-2 pt-3 pb-1 text-navy">
                <p className="font-serif text-xl font-semibold">{ceoBio.name}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Fondateur de Kovart Digital Studios · Promoteur de KDS School
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              05 — À propos de KDS & Direction
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.06] tracking-[-0.03em] text-navy sm:text-5xl md:text-6xl">
              Une institution bâtie pour élever l’image et former la relève.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/85 md:text-lg">
              Basée à Porto-Novo (Quartier Houinvié), <strong>Kovart Digital</strong> associe
              l’exigence d’un studio de production primé à l’international et la pédagogie de
              terrain d’un centre de formation ouvert aux jeunes talents et aux femmes (programme{" "}
              <strong>Women Empowerment</strong>).
            </p>

            <blockquote className="mt-6 rounded-2xl border-l-4 border-orange bg-white p-5 font-serif text-lg text-navy italic shadow-sm">
              « Une passion peut devenir un métier, un métier peut devenir une entreprise et
              une entreprise peut devenir le point de départ d’une industrie. »
            </blockquote>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/a-propos"
                className="shine rounded-xl bg-navy px-6 py-3.5 text-center text-sm font-semibold text-cream transition-colors hover:bg-orange"
              >
                Découvrir KDS & le parcours du fondateur →
              </Link>
              <Link
                href="/kds-school"
                className="rounded-xl border border-navy/25 px-6 py-3.5 text-center text-sm font-semibold text-navy transition-colors hover:border-orange hover:text-orange"
              >
                Programme Women Empowerment
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. ACTIVITÉS RÉCENTES ILLUSTRÉES 2024-2025 */}
      <section className="bg-sand px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                06 — Temps Forts 2024 & 2025
              </p>
              <h2 className="mt-2 font-serif text-3xl text-navy sm:text-5xl">
                Une vie académique et sociale intense.
              </h2>
            </Reveal>
            <Link
              href="/actualites"
              className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange"
            >
              Voir les 20 activités illustrées →
            </Link>
          </div>

          <div className="mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recentActivities.map((act, idx) => (
              <Reveal key={`${act.year}-${act.num}`} delay={idx * 70}>
                <article className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-ink/10 bg-white p-3.5 shadow-sm transition-transform duration-500 hover:-translate-y-1.5">
                  <div>
                    <UncroppedStageImage
                      src={act.image}
                      alt={act.title}
                      className="w-full rounded-xl"
                      imgClassName="rounded-xl"
                    />
                    <div className="px-1.5 pt-3.5">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                        {act.date}
                      </span>
                      <h3 className="mt-1.5 font-serif text-lg leading-snug text-navy sm:text-xl">
                        {act.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-ink/70">Public : {act.audience}</p>
                    </div>
                  </div>
                  <p className="mt-4 border-t border-ink/10 px-1.5 pt-3 text-xs font-semibold text-navy">
                    {act.tag}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. RAIL D'IMAGES EN MOUVEMENT */}
      <section className="bg-paper py-12 lg:py-16" aria-label="Images de l’école et du studio">
        <div className="mx-auto mb-6 flex max-w-[1440px] items-end justify-between gap-4 px-4 sm:px-6 md:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              En mouvement
            </p>
            <h2 className="mt-2 font-serif text-3xl text-navy md:text-5xl">
              Chaque image, en entier.
            </h2>
          </div>
        </div>
        <ImageRail />
      </section>

      {/* 11. GALERIE CAMPUS */}
      <section id="galerie" className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mb-10 md:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              07 — Galerie Campus
            </p>
            <h2 className="mt-3 max-w-[18ch] font-serif text-3xl tracking-[-0.03em] text-navy sm:text-5xl md:text-6xl">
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
              <h2 className="max-w-[13ch] font-serif text-[clamp(2.2rem,6.5vw,5rem)] leading-[0.95] tracking-[-0.03em] text-white">
                Un projet ou une inscription ?
              </h2>
              <a
                href={`tel:${site.phoneTel}`}
                className="mt-6 block font-serif text-[clamp(2rem,5.5vw,4.2rem)] tracking-tight text-white hover:text-orange"
              >
                {site.phoneDisplay}
              </a>
              <a
                href={site.mailto}
                className="mt-2 inline-block break-all text-base font-medium text-cream/90 underline decoration-orange/70 underline-offset-4 transition-colors hover:text-orange sm:text-lg"
              >
                {site.email}
              </a>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/realisations#devis-express"
                  className="shine rounded-xl bg-orange px-6 py-3.5 text-center text-sm font-semibold text-white"
                >
                  Demander un devis gratuit
                </Link>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/30 px-6 py-3.5 text-center text-sm font-semibold text-white hover:border-orange"
                >
                  WhatsApp direct
                </a>
                <a
                  href={site.mailto}
                  className="rounded-xl border border-white/25 px-6 py-3.5 text-center text-sm font-semibold text-white hover:border-orange"
                >
                  Envoyer un e-mail
                </a>
                <a
                  href={site.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/20 px-6 py-3.5 text-center text-sm font-semibold text-cream/85 hover:border-white"
                >
                  Itinéraire Google Maps
                </a>
              </div>
            </div>
            <address className="rounded-2xl border border-white/15 bg-white/5 p-6 not-italic sm:p-8 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                Siège & Campus
              </p>
              <p className="mt-4 font-serif text-2xl leading-snug text-white sm:text-3xl">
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

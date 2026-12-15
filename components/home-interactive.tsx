"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import {
  filieres,
  poles,
  portfolioProjects,
  site,
  whatsappFor,
} from "@/lib/content";
import { UncroppedStageImage } from "@/components/full-image";
import { Reveal } from "@/components/reveal";

type SpotlightFilter = "Tout" | "Photo" | "Drone" | "Studio" | "Événements";

const spotlightItems = [
  {
    id: "projet-culinaire-restaurant",
    filter: "Photo" as const,
    categoryBadge: "PHOTOGRAPHIE CULINAIRE",
    shortLabel: "Culinaire & Pub",
    title: "Photographie culinaire, publicitaire & institutionnelle",
    src: "/images/studios/wt-culinaire-dressage-chef.jpg",
    href: "/realisations",
  },
  {
    id: "projet-drone-territoire",
    filter: "Drone" as const,
    categoryBadge: "DRONE DJI & TERRITOIRES",
    shortLabel: "Drone & Aérien",
    title: "Prises de vues aériennes Tata Somba, immobilier & infrastructures",
    src: "/images/studios/wt-drone-tata-somba.jpg",
    href: "/realisations",
  },
  {
    id: "projet-portraits-studio-corporate",
    filter: "Studio" as const,
    categoryBadge: "STUDIO & CORPORATE",
    shortLabel: "Portraits Studio",
    title: "Portraits de dirigeants, haute couture & séances en studio",
    src: "/images/studios/wt-studio-elegance-royale.jpg",
    href: "/realisations",
  },
  {
    id: "projet-festival-masques",
    filter: "Événements" as const,
    categoryBadge: "GRANDS ÉVÉNEMENTS & LIVE",
    shortLabel: "Festival & Live",
    title: "Couverture officielle du Festival des Masques & concerts live",
    src: "/images/studios/wt-festival-zangbeto.jpg",
    href: "/realisations",
  },
  {
    id: "projet-mariages-et-dot",
    filter: "Photo" as const,
    categoryBadge: "MARIAGES & CÉRÉMONIES",
    shortLabel: "Mariage & Dot",
    title: "Reportages mariages de prestige & cérémonies traditionnelles",
    src: "/images/studios/wt-mariage-complicite.jpg",
    href: "/realisations",
  },
  {
    id: "projet-beninbee-institutionnel",
    filter: "Événements" as const,
    categoryBadge: "REPORTAGE INSTITUTIONNEL",
    shortLabel: "Institutionnel",
    title: "Couverture officielle BeninBee, ONG & conférences nationales",
    src: "/images/studios/wt-beninbee-finale.jpg",
    href: "/realisations",
  },
] as const;

const spotlightFilters: SpotlightFilter[] = ["Tout", "Photo", "Drone", "Studio", "Événements"];

export function HomeHeroCinema() {
  const [filter, setFilter] = useState<SpotlightFilter>("Tout");
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursor, setCursor] = useState({ x: 50, y: 40 });

  const visibleItems = useMemo(() => {
    if (filter === "Tout") return [...spotlightItems];
    return spotlightItems.filter((item) => item.filter === filter);
  }, [filter]);

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  useEffect(() => {
    if (visibleItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleItems.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [visibleItems.length]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const current = visibleItems[activeIndex] ?? visibleItems[0];

  return (
    <section
      id="accueil"
      onMouseMove={handleMouseMove}
      className="hero-grid-bg relative overflow-hidden bg-navy pt-20 pb-12 text-cream sm:pt-24 lg:pt-28 lg:pb-20"
    >
      {/* Dynamic cursor spotlight & ambient aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${cursor.x}% ${cursor.y}%, rgba(228, 83, 43, 0.18), transparent 60%)`,
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-8 px-3.5 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-12">
        {/* PORTFOLIO À LA UNE — FIRST ON MOBILE (exact match to mockup!), RIGHT COLUMN ON DESKTOP */}
        <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#071126] shadow-[0_28px_80px_rgba(0,0,0,0.55)] sm:rounded-3xl">
            {/* Main Portfolio Spotlight Stage — Full Image Displayed Entirely */}
            <div className="relative">
              <UncroppedStageImage
                key={current.src}
                src={current.src}
                alt={current.title}
                loading="eager"
                className="aspect-[4/3] w-full sm:aspect-[16/10]"
                imgClassName="p-1 sm:p-2"
              />

              {/* Subtle gradient overlay for readable typography */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#050c1d] via-[#050c1d]/55 to-[#050c1d]/25"
              />

              {/* Top Pill: ★ PROJET À LA UNE */}
              <div className="absolute left-3.5 right-3.5 top-3.5 z-20 flex items-center justify-between gap-2 sm:left-5 sm:right-5 sm:top-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-navy/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                  <span className="text-amber-400">★</span>
                  <span>PROJET À LA UNE</span>
                  <span className="text-cream/40">·</span>
                  <span className="text-orange">{current.categoryBadge}</span>
                </span>
              </div>

              {/* Bottom Editorial Info + White Rounded CTA */}
              <div className="absolute inset-x-3.5 bottom-3.5 z-20 sm:inset-x-5 sm:bottom-5">
                <h2 className="max-w-xl font-serif text-2xl leading-[1.08] text-white drop-shadow sm:text-3xl md:text-4xl">
                  {current.title}
                </h2>
                <p className="mt-2 text-[11px] font-medium text-cream/85 sm:text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-orange">
                    DISTINCTIONS INTERNATIONALES —{" "}
                  </span>
                  Lauréat UE 2022 · Prix François Sergy 2023
                </p>

                <div className="mt-3.5 flex items-center gap-3">
                  <Link
                    href={current.href}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-navy shadow-lg transition-all hover:bg-orange hover:text-white sm:px-5"
                  >
                    <span>Voir le projet</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Filter Pills + Counter + Prev/Next + Rounded Thumbnails Strip */}
            <div className="border-t border-white/10 bg-[#060f22] p-3.5 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {spotlightFilters.map((tab) => {
                    const isAct = filter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setFilter(tab)}
                        className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                          isAct
                            ? "border border-white/30 bg-white/15 text-white"
                            : "border border-white/10 bg-transparent text-cream/65 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                <div className="flex shrink-0 items-center gap-2 text-xs">
                  <span className="font-mono text-[11px] text-cream/70">
                    <span className="text-orange">
                      {String(activeIndex + 1).padStart(2, "0")}
                    </span>{" "}
                    / {String(visibleItems.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    aria-label="Projet précédent"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + visibleItems.length) % visibleItems.length,
                      )
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-cream hover:border-orange hover:text-orange"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Projet suivant"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % visibleItems.length)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-cream hover:border-orange hover:text-orange"
                  >
                    ›
                  </button>
                </div>
              </div>

              {/* Rounded Thumbnails Row matching the mockup */}
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2.5">
                {spotlightItems.map((item) => {
                  const isCurrent = item.id === current.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setFilter("Tout");
                        const idx = spotlightItems.findIndex((x) => x.id === item.id);
                        setActiveIndex(idx >= 0 ? idx : 0);
                      }}
                      className={`group relative overflow-hidden rounded-xl border text-left transition-all ${
                        isCurrent
                          ? "border-2 border-orange ring-2 ring-orange/30"
                          : "border-white/15 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <UncroppedStageImage
                        src={item.src}
                        alt={item.shortLabel}
                        className="aspect-[16/11] w-full"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-2 py-1.5">
                        <span className="block truncate text-[10px] font-semibold text-white">
                          {item.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* HERO SLOGAN & PRIMARY CTAs — SECOND ON MOBILE (matching mockup!), LEFT COLUMN ON DESKTOP */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <p className="hero-line flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange sm:text-xs">
            <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
            <span>KOVART DIGITAL STUDIOS & SCHOOL · PORTO-NOVO</span>
          </p>

          <h1 className="mt-4 font-serif text-[clamp(2.45rem,8vw,5.2rem)] leading-[0.94] tracking-[-0.035em] text-white">
            <span className="hero-line block" style={{ animationDelay: "0.08s" }}>
              Quand l’avenir
            </span>
            <span className="hero-line block" style={{ animationDelay: "0.18s" }}>
              vous ouvre
            </span>
            <span
              className="hero-line block text-orange italic"
              style={{ animationDelay: "0.28s" }}
            >
              ses portes.
            </span>
          </h1>

          <p
            className="hero-line mt-4 max-w-md text-sm leading-relaxed text-cream/80 sm:text-base"
            style={{ animationDelay: "0.4s" }}
          >
            Production audiovisuelle, prises de vues drone, communication digitale et
            formations professionnelles certifiées aux métiers de l’image et du numérique.
          </p>

          {/* Rounded Full-Width Mobile CTAs exactly like the mockup */}
          <div
            className="hero-line mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "0.52s" }}
          >
            <Link
              href="/realisations"
              className="shine w-full rounded-xl bg-orange px-6 py-3.5 text-center text-sm font-semibold text-white shadow-[0_12px_30px_rgba(228,83,43,0.35)] transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              Voir nos projets réalisés & Devis
            </Link>
            <Link
              href="/kds-school"
              className="w-full rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:border-orange hover:bg-white/10 sm:w-auto"
            >
              Découvrir les 7 filières →
            </Link>
          </div>

          <div
            className="hero-line mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-cream/60"
            style={{ animationDelay: "0.64s" }}
          >
            <Link href="/kds-studios" className="hover:text-orange">
              • KDS Studios 3D
            </Link>
            <a href={`tel:${site.phoneTel}`} className="hover:text-orange">
              • Inscriptions & Devis : {site.phoneTel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePortfolioSpotlightSection() {
  const featuredProjects = portfolioProjects.slice(0, 6);

  return (
    <section id="portfolio-accueil" className="bg-navy px-4 py-16 text-cream sm:px-6 md:px-8 lg:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
              01 — Portfolio à la Lumière · Réalisations Clients
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              Les projets réalisés par KDS Studios.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
              Chaque image est affichée en entier pour vous laisser apprécier le cadrage, la
              lumière et la finition de nos livrables réels.
            </p>
          </Reveal>

          <Reveal delay={90}>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/realisations"
                className="shine rounded-xl bg-orange px-6 py-3.5 text-sm font-semibold text-white shadow-lg"
              >
                Explorer les 10 études de cas & Devis →
              </Link>
              <Link
                href="/kds-studios"
                className="rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white hover:border-orange"
              >
                Expérience 3D KDS Studios
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 3) * 80}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#091735] p-3.5 shadow-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/70">
                <div>
                  <div className="relative overflow-hidden rounded-xl">
                    <UncroppedStageImage
                      src={project.gallery[0].src}
                      alt={project.title}
                      className="aspect-[16/11] w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-103"
                    />
                    <span className="absolute left-3 top-3 z-20 rounded-full bg-navy/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-orange backdrop-blur-sm">
                      {project.sector}
                    </span>
                  </div>

                  <div className="px-1.5 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/60">
                      {project.client} · {project.year}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl leading-snug text-white group-hover:text-orange sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-cream/75 sm:text-sm">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 px-1.5 pt-3.5">
                  <span className="text-[11px] text-cream/60">
                    {project.gallery.length} photos dans le dossier
                  </span>
                  <Link
                    href="/realisations"
                    className="rounded-lg bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-orange"
                  >
                    Voir & Chiffrer →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const poleVisuals: Record<string, string> = {
  "kds-studios": "/images/studios/wt-drone-tata-somba.jpg",
  "kds-school": "/images/salle.jpg",
  "kds-medias": "/images/studios/wt-beninbee-finale.jpg",
};

export function SpotlightPolesGrid() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const onMove = (e: MouseEvent<HTMLElement>, idx: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredIdx(idx);
    setSpot({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-3">
      {poles.map((pole, idx) => {
        const isHovered = hoveredIdx === idx;
        const bgImg = poleVisuals[pole.slug] ?? "/images/salle.jpg";
        return (
          <Reveal key={pole.slug} delay={idx * 95}>
            <article
              onMouseMove={(e) => onMove(e, idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_16px_42px_rgba(14,33,71,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-orange/60 hover:shadow-[0_28px_65px_rgba(14,33,71,0.14)] sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHovered ? 1 : 0,
                  background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(228, 83, 43, 0.1), transparent 65%)`,
                }}
              />

              <div className="relative z-10">
                <UncroppedStageImage
                  src={bgImg}
                  alt={pole.name}
                  className="mb-5 aspect-[16/10] w-full rounded-xl"
                  imgClassName="transition-transform duration-700 group-hover:scale-103"
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-3xl text-orange">{pole.num}</span>
                  <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                    {pole.tag}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-3xl text-navy">{pole.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{pole.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-ink/10 pt-4 text-xs font-medium text-navy">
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
                className="relative z-10 mt-7 inline-flex items-center justify-between border-t border-ink/10 pt-4 text-sm font-semibold text-navy transition-colors group-hover:text-orange"
              >
                <span>{pole.cta}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

export function InteractiveFilieresExplorer() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = filieres[selectedIdx];

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Interactive List */}
      <ol className="space-y-2.5 lg:col-span-7">
        {filieres.map((item, index) => {
          const active = index === selectedIdx;
          return (
            <li
              key={item.num}
              onMouseEnter={() => setSelectedIdx(index)}
              onFocus={() => setSelectedIdx(index)}
              onClick={() => setSelectedIdx(index)}
              className={`cursor-pointer rounded-2xl border px-4 py-4 transition-all duration-300 sm:px-5 sm:py-5 ${
                active
                  ? "border-orange bg-white shadow-[0_12px_32px_rgba(14,33,71,0.08)]"
                  : "border-ink/10 bg-white/70 hover:bg-white"
              }`}
            >
              <div className="grid gap-2 sm:grid-cols-[auto_1fr] sm:gap-5">
                <span
                  className={`font-serif text-2xl transition-colors ${
                    active ? "text-orange" : "text-navy/60"
                  }`}
                >
                  {item.num}
                </span>
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-xl tracking-[-0.02em] text-navy sm:text-2xl md:text-3xl">
                      {item.title}
                    </h3>
                    <span
                      className={`text-sm transition-transform ${
                        active ? "translate-x-1 text-orange" : "text-ink/30"
                      }`}
                    >
                      →
                    </span>
                  </div>

                  <p className="mt-1.5 max-w-xl text-sm text-ink/75">{item.text}</p>

                  {active ? (
                    <div className="mt-4 space-y-3">
                      {/* Inline uncropped preview on mobile so mobile users see it right away! */}
                      <div className="lg:hidden">
                        <UncroppedStageImage
                          src={item.previewSrc}
                          alt={item.previewCaption}
                          className="aspect-[16/10] w-full rounded-xl"
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {item.modules.map((mod) => (
                          <span
                            key={mod}
                            className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-navy"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-3 pt-1">
                        <Link
                          href={`/contact?pole=school&offre=${encodeURIComponent(item.title)}`}
                          className="rounded-xl bg-orange px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                        >
                          Se préinscrire
                        </Link>
                        <a
                          href={whatsappFor(item.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl border border-navy/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:border-orange hover:text-orange"
                        >
                          Poser une question WhatsApp
                        </a>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Sticky Live Full-Image Visual Preview on Desktop */}
      <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-navy p-3 text-cream shadow-[0_24px_60px_rgba(14,33,71,0.16)]">
          <div className="relative overflow-hidden rounded-xl">
            <UncroppedStageImage
              key={current.previewSrc}
              src={current.previewSrc}
              alt={current.previewCaption}
              className="aspect-[4/3] w-full"
            />
            <span className="absolute left-3.5 top-3.5 z-20 rounded-full bg-orange px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-white">
              Filière {current.num} / 07
            </span>
          </div>
          <div className="p-4">
            <p className="font-serif text-2xl text-white">{current.title}</p>
            <p className="mt-1.5 text-sm text-cream/75">{current.previewCaption}</p>
            <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs">
              <span className="uppercase tracking-[0.14em] text-orange">
                Formation certifiée · Porto-Novo
              </span>
              <Link href="/kds-school" className="font-semibold text-white hover:text-orange">
                Tout le programme →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

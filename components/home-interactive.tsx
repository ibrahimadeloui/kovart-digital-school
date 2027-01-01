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
import { Reveal } from "@/components/reveal";

type SpotlightFilter = "Tout" | "Photo" | "Drone" | "Studio" | "Événements";

const spotlightItems = [
  {
    id: "projet-studio-couple-pop",
    filter: "Studio" as const,
    categoryBadge: "STUDIO & PORTRAITS",
    shortLabel: "Couple & Studio",
    title: "Shooting Studio Couple, Beauté & Portraits Signatures",
    src: "/images/studios/kds-studio-couple-rose-closeup.jpg",
    href: "/realisations",
  },
  {
    id: "projet-editorial-plage-rochers",
    filter: "Photo" as const,
    categoryBadge: "ÉDITORIAL MODE",
    shortLabel: "Mode & Plage",
    title: "Direction artistique mode, plage & flash déporté de nuit",
    src: "/images/studios/kds-mode-plage-heure-bleue.jpg",
    href: "/realisations",
  },
  {
    id: "projet-beaute-glamour-studio",
    filter: "Studio" as const,
    categoryBadge: "BEAUTÉ & GLAMOUR",
    shortLabel: "Beauté Studio",
    title: "Campagne beauté, maquillage éditorial & lumière sculptée",
    src: "/images/studios/kds-beaute-glamour-profil.jpg",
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
    id: "projet-festival-masques",
    filter: "Événements" as const,
    categoryBadge: "GRANDS ÉVÉNEMENTS",
    shortLabel: "Festival & Live",
    title: "Couverture officielle du Festival des Masques & concerts live",
    src: "/images/studios/wt-festival-zangbeto.jpg",
    href: "/realisations",
  },
  {
    id: "projet-culinaire-restaurant",
    filter: "Photo" as const,
    categoryBadge: "PHOTOGRAPHIE CULINAIRE",
    shortLabel: "Culinaire & Pub",
    title: "Photographie culinaire, publicitaire & institutionnelle",
    src: "/images/studios/wt-culinaire-dressage-chef.jpg",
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${cursor.x}% ${cursor.y}%, rgba(228, 83, 43, 0.18), transparent 60%)`,
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-8 px-3.5 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-12">
        {/* PORTFOLIO À LA UNE — 100% RESPONSIVE (NO TEXT OVERLAPPING PHOTO, NO SCROLLBAR) */}
        <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#071126] p-3.5 shadow-[0_28px_80px_rgba(0,0,0,0.55)] sm:rounded-3xl sm:p-5">
            {/* Top Badge Bar (Never wraps over photo!) */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream sm:text-[11px]">
                <span className="text-amber-400">★</span>
                <span>Projet à la une</span>
              </span>
              <span className="rounded-full bg-orange/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-orange sm:text-[11px]">
                {current.categoryBadge}
              </span>
            </div>

            {/* Full Uncovered & Uncropped Photo */}
            <div className="overflow-hidden rounded-xl bg-[#050c1d]">
              <img
                key={current.src}
                src={current.src}
                alt={current.title}
                loading="eager"
                className="mx-auto block h-auto max-h-[300px] w-full object-contain sm:max-h-[380px]"
              />
            </div>

            {/* Clean Responsive Text & CTA Below Photo */}
            <div className="mt-4">
              <h2 className="font-serif text-xl leading-snug text-white break-words sm:text-2xl md:text-3xl">
                {current.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-cream/80">
                <span className="font-semibold uppercase tracking-[0.12em] text-orange">
                  Distinctions internationales —{" "}
                </span>
                Lauréat UE 2022 · Prix François Sergy 2023
              </p>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-navy shadow transition-colors hover:bg-orange hover:text-white sm:px-5"
                >
                  <span>Voir le projet</span>
                  <span>→</span>
                </Link>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-xs text-cream/75">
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
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-sm text-cream hover:border-orange hover:text-orange"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Projet suivant"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % visibleItems.length)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-sm text-cream hover:border-orange hover:text-orange"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>

            {/* Wrapping Filter Pills (Zero Scrollbar!) + Responsive 2/3/6-Col Thumbnails */}
            <div className="mt-4 border-t border-white/10 pt-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {spotlightFilters.map((tab) => {
                  const isAct = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                        isAct
                          ? "bg-orange text-white"
                          : "border border-white/15 bg-white/5 text-cream/75 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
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
                      className={`group flex flex-col overflow-hidden rounded-xl border bg-[#050c1d] text-left transition-all ${
                        isCurrent
                          ? "border-2 border-orange ring-2 ring-orange/30"
                          : "border-white/15 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div className="flex h-16 w-full items-center justify-center overflow-hidden bg-[#050c1d] p-1">
                        <img
                          src={item.src}
                          alt={item.shortLabel}
                          loading="lazy"
                          className="max-h-full max-w-full rounded-lg object-contain"
                        />
                      </div>
                      <span className="block w-full truncate border-t border-white/10 bg-[#081530] px-2 py-1 text-[10px] font-semibold text-white">
                        {item.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* HERO SLOGAN & PRIMARY CTAs */}
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-5">
          <p className="hero-line flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-orange sm:text-xs">
            <span className="rec-dot h-2 w-2 shrink-0 rounded-full bg-orange" />
            <span>KOVART DIGITAL STUDIOS & SCHOOL · PORTO-NOVO</span>
          </p>

          <h1 className="mt-4 font-serif text-[clamp(2.35rem,7.8vw,5.1rem)] leading-[0.95] tracking-[-0.035em] text-white">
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
            className="hero-line mt-4 max-w-md text-sm leading-relaxed text-cream/85 sm:text-base"
            style={{ animationDelay: "0.4s" }}
          >
            Production audiovisuelle, prises de vues drone, communication digitale et
            formations professionnelles certifiées aux métiers de l’image et du numérique.
          </p>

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
            className="hero-line mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-cream/65"
            style={{ animationDelay: "0.64s" }}
          >
            <Link href="/kds-studios" className="hover:text-orange">
              • KDS Studios 3D
            </Link>
            <a href={`tel:${site.phoneTel}`} className="hover:text-orange">
              • Inscriptions & Devis : {site.phoneDisplay}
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
            <h2 className="mt-3 font-serif text-3xl leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              Les projets réalisés par KDS Studios.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
              Découvrez nos réalisations concrètes pour les entreprises, institutions,
              événements nationaux, restaurants et familles.
            </p>
          </Reveal>

          <Reveal delay={90}>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/realisations"
                className="shine rounded-xl bg-orange px-6 py-3.5 text-center text-sm font-semibold text-white shadow-lg"
              >
                Explorer les {portfolioProjects.length} études de cas & Devis →
              </Link>
              <Link
                href="/kds-studios"
                className="rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-center text-sm font-semibold text-white hover:border-orange"
              >
                Expérience 3D KDS Studios
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 3) * 70}>
              <article className="group flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#091735] p-3.5 shadow-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/70">
                <div>
                  <div className="overflow-hidden rounded-xl bg-[#050c1d]">
                    <img
                      src={project.gallery[0].src}
                      alt={project.title}
                      loading="lazy"
                      className="mx-auto block h-auto max-h-[340px] w-full rounded-xl object-contain transition-transform duration-700 group-hover:scale-103"
                    />
                  </div>

                  <div className="px-1.5 pt-4">
                    <span className="inline-block rounded-full bg-orange/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-orange">
                      {project.sector}
                    </span>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-cream/60">
                      {project.client} · {project.year}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl leading-snug text-white break-words group-hover:text-orange sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-cream/75 sm:text-sm">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-1.5 pt-3.5">
                  <span className="text-[11px] text-cream/60">
                    {project.gallery.length} photos dans le dossier
                  </span>
                  <Link
                    href="/realisations"
                    className="rounded-lg bg-orange px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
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
    <div className="mt-10 grid items-start gap-6 lg:grid-cols-3">
      {poles.map((pole, idx) => {
        const isHovered = hoveredIdx === idx;
        const bgImg = poleVisuals[pole.slug] ?? "/images/salle.jpg";
        return (
          <Reveal key={pole.slug} delay={idx * 80}>
            <article
              onMouseMove={(e) => onMove(e, idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_16px_42px_rgba(14,33,71,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/60 sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHovered ? 1 : 0,
                  background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(228, 83, 43, 0.1), transparent 65%)`,
                }}
              />

              <div className="relative z-10 min-w-0">
                <div className="mb-5 overflow-hidden rounded-xl bg-paper">
                  <img
                    src={bgImg}
                    alt={pole.name}
                    loading="lazy"
                    className="block h-auto w-full rounded-xl transition-transform duration-700 group-hover:scale-103"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif text-3xl text-orange">{pole.num}</span>
                  <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                    {pole.tag}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl text-navy sm:text-3xl">{pole.name}</h3>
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
      <ol className="min-w-0 space-y-2.5 lg:col-span-7">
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
              <div className="grid min-w-0 gap-2 sm:grid-cols-[auto_1fr] sm:gap-5">
                <span
                  className={`font-serif text-2xl transition-colors ${
                    active ? "text-orange" : "text-navy/60"
                  }`}
                >
                  {item.num}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-xl tracking-[-0.02em] text-navy break-words sm:text-2xl md:text-3xl">
                      {item.title}
                    </h3>
                    <span
                      className={`shrink-0 text-sm transition-transform ${
                        active ? "translate-x-1 text-orange" : "text-ink/30"
                      }`}
                    >
                      →
                    </span>
                  </div>

                  <p className="mt-1.5 max-w-xl text-sm text-ink/75">{item.text}</p>

                  {active ? (
                    <div className="mt-4 space-y-3">
                      <div className="overflow-hidden rounded-xl bg-paper lg:hidden">
                        <img
                          src={item.previewSrc}
                          alt={item.previewCaption}
                          className="mx-auto block h-auto max-h-[340px] w-full rounded-xl object-contain"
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
                      <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
                        <Link
                          href={`/contact?pole=school&offre=${encodeURIComponent(item.title)}`}
                          className="rounded-xl bg-orange px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white"
                        >
                          Se préinscrire
                        </Link>
                        <a
                          href={whatsappFor(item.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl border border-navy/25 px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:border-orange hover:text-orange"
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

      <div className="hidden min-w-0 lg:sticky lg:top-28 lg:col-span-5 lg:block">
        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-navy p-3 text-cream shadow-[0_24px_60px_rgba(14,33,71,0.16)]">
          <div className="relative overflow-hidden rounded-xl bg-[#050c1d]">
            <img
              key={current.previewSrc}
              src={current.previewSrc}
              alt={current.previewCaption}
              className="mx-auto block h-auto max-h-[420px] w-full rounded-xl object-contain"
            />
            <span className="absolute left-3.5 top-3.5 rounded-full bg-orange px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-white">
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

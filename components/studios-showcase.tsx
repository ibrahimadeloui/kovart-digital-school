"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import {
  studioCategories,
  studiosServices,
  studiosWorks,
  whatsappQuoteFor,
  type StudioWork,
  type StudioWorkCategory,
} from "@/lib/content";
import { Reveal } from "@/components/reveal";

function TiltWorkCard({
  work,
  index,
  onOpen,
}: {
  work: StudioWork;
  index: number;
  onOpen: () => void;
}) {
  const [style, setStyle] = useState<{
    transform: string;
    glareX: number;
    glareY: number;
    hovered: boolean;
  }>({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    glareX: 50,
    glareY: 50,
    hovered: false,
  });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 16;
    const rotateX = (0.5 - y) * 16;
    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
      hovered: true,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      glareX: 50,
      glareY: 50,
      hovered: false,
    });
  };

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: style.transform,
        animationDelay: `${(index % 8) * 55}ms`,
        transition: style.hovered
          ? "transform 110ms ease-out, box-shadow 300ms ease"
          : "transform 550ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 550ms ease",
      }}
      className="portfolio-card-enter group relative block w-full overflow-hidden border border-white/10 bg-[#0b1836] text-left shadow-[0_18px_45px_rgba(4,10,24,0.45)] hover:border-orange/70 hover:shadow-[0_28px_70px_rgba(228,83,43,0.24)]"
    >
      <div
        className={`relative w-full overflow-hidden bg-[#081226] ${
          work.orientation === "portrait" ? "aspect-[4/5]" : "aspect-[16/11]"
        }`}
      >
        <img
          src={work.src}
          alt={work.title}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
        />

        {/* Specular spotlight glare following cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: style.hovered ? 1 : 0,
            background: `radial-gradient(circle at ${style.glareX}% ${style.glareY}%, rgba(255,255,255,0.34), rgba(228,83,43,0.12) 34%, transparent 64%)`,
          }}
        />

        {/* Cinema corner brackets */}
        <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-white/50 transition-colors group-hover:border-orange" />
        <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-white/50 transition-colors group-hover:border-orange" />
        <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-white/50 transition-colors group-hover:border-orange" />
        <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-white/50 transition-colors group-hover:border-orange" />

        {/* Category pill */}
        <div className="absolute left-4 top-4 flex items-center gap-2 bg-navy/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-cream backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          {work.category}
        </div>

        {/* Gradient & hover reveal */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060e20] via-[#060e20]/80 to-transparent p-4 pt-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange">
            {work.project} · {work.year}
          </p>
          <h3 className="mt-1 font-serif text-xl leading-snug text-white sm:text-2xl">
            {work.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-cream/75">
            {work.description}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-transform group-hover:translate-x-1 group-hover:text-orange">
            Ouvrir en plein écran →
          </span>
        </div>
      </div>
    </button>
  );
}

export function StudiosShowcase() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [stageIndex, setStageIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [category, setCategory] = useState<StudioWorkCategory>("Tous");
  const [lightboxWork, setLightboxWork] = useState<StudioWork | null>(null);

  const heroHighlights = useMemo(() => studiosWorks.slice(0, 8), []);
  const stageWorks = useMemo(() => studiosWorks.slice(0, 16), []);

  const filteredWorks = useMemo(() => {
    if (category === "Tous") return studiosWorks;
    return studiosWorks.filter((w) => w.category === category);
  }, [category]);

  // Auto-cycle Hero viewfinder stack
  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroHighlights.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [heroHighlights.length]);

  // Auto-cycle 3D Coverflow stage
  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % stageWorks.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay, stageWorks.length]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxWork) return;
    const currentIdx = studiosWorks.findIndex((w) => w.id === lightboxWork.id);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxWork(null);
      if (e.key === "ArrowRight") {
        const next = studiosWorks[(currentIdx + 1) % studiosWorks.length];
        setLightboxWork(next);
      }
      if (e.key === "ArrowLeft") {
        const prev = studiosWorks[(currentIdx - 1 + studiosWorks.length) % studiosWorks.length];
        setLightboxWork(prev);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxWork]);

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x: nx, y: ny });
  };

  const firstStrip = useMemo(() => {
    const slice = studiosWorks.slice(0, 18);
    return [...slice, ...slice];
  }, []);

  const secondStrip = useMemo(() => {
    const slice = studiosWorks.slice(18, 36);
    return [...slice, ...slice];
  }, []);

  const activeStageWork = stageWorks[stageIndex];
  const lightboxIndex = lightboxWork
    ? studiosWorks.findIndex((w) => w.id === lightboxWork.id)
    : -1;

  return (
    <>
      {/* 1. HERO CINÉMATOGRAPHIQUE INTERACTIF 3D */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
        className="studio-glow relative overflow-hidden pt-28 pb-16 text-cream lg:min-h-[96svh] lg:pt-36 lg:pb-24"
      >
        {/* Animated concentric lens rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-32 h-[540px] w-[540px] opacity-20 sm:h-[700px] sm:w-[700px]"
        >
          <div className="aperture-spin h-full w-full rounded-full border border-dashed border-cream/50" />
          <div className="aperture-spin-reverse absolute inset-12 rounded-full border border-orange/60" />
          <div className="aperture-spin absolute inset-24 rounded-full border border-dotted border-cream/40" />
        </div>

        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 md:px-8 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-6">
            <div className="hero-line inline-flex flex-wrap items-center gap-3 border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
              <span className="rec-dot h-2.5 w-2.5 rounded-full bg-orange" />
              <span>REC · KDS STUDIOS</span>
              <span className="text-cream/40">|</span>
              <span className="text-orange">PORTO-NOVO, BÉNIN</span>
            </div>

            <h1 className="mt-6 font-serif text-[clamp(2.6rem,6.5vw,5.6rem)] leading-[0.94] tracking-[-0.035em] text-white">
              <span className="hero-line block" style={{ animationDelay: "0.08s" }}>
                L’image qui
              </span>
              <span className="hero-line block text-orange italic" style={{ animationDelay: "0.18s" }}>
                impose votre
              </span>
              <span className="hero-line block" style={{ animationDelay: "0.28s" }}>
                signature.
              </span>
            </h1>

            <p
              className="hero-line mt-6 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg"
              style={{ animationDelay: "0.4s" }}
            >
              Pôle de production audiovisuelle de <strong>Kovart Digital Studios</strong> :
              photographie corporate & événementielle, films institutionnels, spots
              publicitaires, prises de vues aériennes par <strong>drone stabilisé & FPV</strong>{" "}
              et identité visuelle.
            </p>

            <div
              className="hero-line mt-8 flex flex-wrap gap-3.5"
              style={{ animationDelay: "0.52s" }}
            >
              <a
                href="#showreel-3d"
                className="shine bg-orange px-6 py-3.5 text-sm font-semibold text-white"
              >
                Explorer nos réalisations
              </a>
              <Link
                href="/contact?pole=studios"
                className="border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-orange hover:bg-white/10"
              >
                Demander un devis
              </Link>
            </div>

            <div
              className="hero-line mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6"
              style={{ animationDelay: "0.64s" }}
            >
              <div>
                <p className="font-serif text-3xl text-orange sm:text-4xl">2021</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-cream/65">
                  Création à Porto-Novo
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-white sm:text-4xl">5 Pôles</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-cream/65">
                  Photo · Vidéo · Drone · Design
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-white sm:text-4xl">4K / FPV</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-cream/65">
                  Captation sol & aérienne
                </p>
              </div>
            </div>
          </div>

          {/* Interactive 3D Floating Viewfinder Stack */}
          <div className="hero-visual perspective-stage relative lg:col-span-6">
            <div
              className="relative mx-auto max-w-xl transition-transform duration-300 ease-out"
              style={{
                transform: `rotateY(${mousePos.x * 8}deg) rotateX(${-mousePos.y * 8}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Back Ghost Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 -rotate-3 border border-orange/35 bg-orange/10"
                style={{ transform: "translateZ(-45px) rotate(-3deg)" }}
              />

              {/* Main Camera Viewfinder Frame */}
              <div className="relative overflow-hidden border border-white/25 bg-[#050c1c] shadow-[0_35px_90px_rgba(0,0,0,0.65)]">
                {/* HUD Top Bar */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#061024]/90 px-4 py-2.5 font-mono text-[11px] tracking-widest text-cream/80">
                  <span className="flex items-center gap-2">
                    <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
                    KDS-CAM A · RAW
                  </span>
                  <span>ISO 400 · 1/250s · f/1.8</span>
                  <span className="text-orange">
                    {String(heroSlide + 1).padStart(2, "0")}/{String(heroHighlights.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Crossfading Ken Burns Photos */}
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#061024]">
                  {heroHighlights.map((item, idx) => {
                    const active = idx === heroSlide;
                    return (
                      <img
                        key={item.id}
                        src={item.src}
                        alt={item.title}
                        className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-1000 ${
                          active ? "ken-burns opacity-100" : "opacity-0"
                        }`}
                      />
                    );
                  })}

                  {/* Viewfinder center crosshair */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <div className="h-10 w-10 border border-white/25" />
                  </div>

                  {/* Active Shot Caption */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050c1c] via-[#050c1c]/75 to-transparent p-4 pt-12">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange">
                      {heroHighlights[heroSlide].project}
                    </p>
                    <p className="mt-1 font-serif text-xl text-white sm:text-2xl">
                      {heroHighlights[heroSlide].title}
                    </p>
                  </div>
                </div>

                {/* Slide selector pills */}
                <div className="flex items-center justify-between gap-2 bg-[#061024] px-4 py-3">
                  <div className="flex gap-1.5">
                    {heroHighlights.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Afficher l’aperçu ${idx + 1}`}
                        onClick={() => setHeroSlide(idx)}
                        className={`h-1.5 transition-all ${
                          idx === heroSlide ? "w-8 bg-orange" : "w-3 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxWork(heroHighlights[heroSlide])}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-cream hover:text-orange"
                  >
                    Agrandir ⤢
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCÈNE 3D COVERFLOW HOLOGRAPHIQUE ("ANIMATION DE OUF") */}
      <section
        id="showreel-3d"
        className="relative overflow-hidden bg-[#071126] py-16 text-cream lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
                01 — Scène 3D Interactive
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-5xl">
                Nos reportages en immersion 3D.
              </h2>
              <p className="mt-3 max-w-xl text-sm text-cream/70 sm:text-base">
                Faites défiler nos productions réelles réalisées à Porto-Novo : cliquez sur
                une carte latérale pour la faire pivoter au premier plan ou ouvrez-la en haute
                définition.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                  autoPlay
                    ? "border-orange bg-orange/15 text-orange"
                    : "border-white/25 text-cream hover:border-white"
                }`}
              >
                {autoPlay ? "❚❚ Pause 3D" : "▶ Lecture 3D"}
              </button>
              <button
                type="button"
                aria-label="Œuvre précédente"
                onClick={() =>
                  setStageIndex((prev) => (prev - 1 + stageWorks.length) % stageWorks.length)
                }
                className="border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-orange hover:text-orange"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Œuvre suivante"
                onClick={() => setStageIndex((prev) => (prev + 1) % stageWorks.length)}
                className="border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-orange hover:text-orange"
              >
                →
              </button>
            </div>
          </div>

          {/* 3D Coverflow Stage */}
          <div className="perspective-stage relative mt-10 flex h-[390px] items-center justify-center sm:h-[490px] lg:h-[540px]">
            {stageWorks.map((work, idx) => {
              let offset = idx - stageIndex;
              const half = Math.floor(stageWorks.length / 2);
              if (offset > half) offset -= stageWorks.length;
              if (offset < -half) offset += stageWorks.length;

              const abs = Math.abs(offset);
              const visible = abs <= 2;

              const translateX = offset * 52;
              const translateZ = -abs * 150;
              const rotateY = offset * -34;
              const scale = offset === 0 ? 1 : abs === 1 ? 0.84 : 0.68;
              const opacity = offset === 0 ? 1 : abs === 1 ? 0.68 : visible ? 0.34 : 0;

              return (
                <div
                  key={work.id}
                  onClick={() => {
                    if (offset === 0) {
                      setLightboxWork(work);
                    } else {
                      setStageIndex(idx);
                    }
                  }}
                  role="button"
                  tabIndex={visible ? 0 : -1}
                  aria-label={work.title}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (offset === 0) setLightboxWork(work);
                      else setStageIndex(idx);
                    }
                  }}
                  style={{
                    transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex: 30 - abs * 10,
                    pointerEvents: visible ? "auto" : "none",
                    transition:
                      "transform 750ms cubic-bezier(0.16, 1, 0.3, 1), opacity 650ms ease",
                  }}
                  className={`absolute w-[84vw] max-w-[660px] cursor-pointer overflow-hidden border bg-[#0c1b3b] shadow-[0_30px_80px_rgba(0,0,0,0.65)] ${
                    offset === 0 ? "border-orange" : "border-white/15 hover:border-white/40"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060f22]">
                    <img
                      src={work.src}
                      alt={work.title}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050c1c] via-[#050c1c]/70 to-transparent p-4 sm:p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="bg-orange px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                          {work.category}
                        </span>
                        <span className="font-mono text-xs text-cream/70">
                          {String(idx + 1).padStart(2, "0")} / {String(stageWorks.length).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-xl text-white sm:text-3xl">
                        {work.title}
                      </h3>
                      <p className="mt-1 text-xs text-cream/75 sm:text-sm">{work.project}</p>
                    </div>
                  </div>
                  {offset === 0 && autoPlay ? (
                    <div className="h-1 w-full bg-white/10">
                      <div key={stageIndex} className="stage-progress h-full w-full bg-orange" />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Active Stage Details Bar */}
          {activeStageWork ? (
            <div className="mx-auto mt-4 flex max-w-3xl flex-col items-center justify-between gap-4 border border-white/10 bg-white/5 px-5 py-4 text-center sm:flex-row sm:text-left">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  {activeStageWork.project} · {activeStageWork.year}
                </p>
                <p className="mt-1 text-sm text-cream/85">{activeStageWork.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxWork(activeStageWork)}
                className="shrink-0 bg-orange px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white"
              >
                Voir en HD ⤢
              </button>
            </div>
          ) : null}
        </div>
      </section>

      {/* 3. DOUBLE RUBAN CINÉTIQUE PELLICULE 35MM */}
      <section
        aria-label="Pellicule photographique KDS Studios en mouvement"
        className="overflow-hidden border-y border-white/10 bg-[#050c1b] py-12 text-cream"
      >
        <div className="mb-6 px-4 text-center sm:px-6">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-orange">
            ● PELLICULE 35MM KDS STUDIOS — REPORTAGES AUTHENTIQUES EN CONTINU ●
          </p>
        </div>

        {/* Strip 1: Leftward */}
        <div className="-rotate-1 py-2">
          <div className="sprocket-bar mb-2 h-2.5 w-full" />
          <div className="filmstrip-left">
            {firstStrip.map((work, index) => (
              <button
                key={`strip1-${work.id}-${index}`}
                type="button"
                onClick={() => setLightboxWork(work)}
                className="group relative h-48 w-72 shrink-0 overflow-hidden border border-white/15 bg-navy text-left sm:h-56 sm:w-88"
              >
                <img
                  src={work.src}
                  alt={work.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <span className="absolute left-3 top-2.5 font-mono text-[10px] tracking-widest text-orange">
                  RAW #{String((index % 12) + 1).padStart(2, "0")}
                </span>
                <span className="absolute inset-x-3 bottom-2.5 truncate font-serif text-base text-white">
                  {work.title}
                </span>
              </button>
            ))}
          </div>
          <div className="sprocket-bar mt-2 h-2.5 w-full" />
        </div>

        {/* Strip 2: Rightward */}
        <div className="mt-4 rotate-1 py-2">
          <div className="sprocket-bar mb-2 h-2.5 w-full" />
          <div className="filmstrip-right">
            {secondStrip.map((work, index) => (
              <button
                key={`strip2-${work.id}-${index}`}
                type="button"
                onClick={() => setLightboxWork(work)}
                className="group relative h-48 w-72 shrink-0 overflow-hidden border border-white/15 bg-navy text-left sm:h-56 sm:w-88"
              >
                <img
                  src={work.src}
                  alt={work.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <span className="absolute left-3 top-2.5 font-mono text-[10px] tracking-widest text-orange">
                  KDS #{String((index % 12) + 13).padStart(2, "0")}
                </span>
                <span className="absolute inset-x-3 bottom-2.5 truncate font-serif text-base text-white">
                  {work.title}
                </span>
              </button>
            ))}
          </div>
          <div className="sprocket-bar mt-2 h-2.5 w-full" />
        </div>
      </section>

      {/* 4. PORTFOLIO FILTRABLE AVEC CARTES MAGNÉTIQUES 3D TILT */}
      <section id="portfolio" className="bg-[#0a1631] px-4 py-16 text-cream sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
                02 — Travaux Réalisés
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-[-0.03em] text-white md:text-6xl">
                Le portfolio KDS Studios.
              </h2>
              <p className="mt-3 max-w-2xl text-cream/75">
                Sélection authentique de 36 productions réalisées par Kovart Digital Studios :
                prises de vues aériennes par drone DJI, portraits haute couture en studio,
                Festival des Masques de Porto-Novo, mariages & cérémonies de dot, photographie
                culinaire, BeninBee et conférences. Survolez une œuvre pour activer le relief
                optique 3D.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les réalisations">
              {studioCategories.map((cat) => {
                const count =
                  cat === "Tous"
                    ? studiosWorks.length
                    : studiosWorks.filter((w) => w.category === cat).length;
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                      active
                        ? "bg-orange text-white shadow-[0_10px_25px_rgba(228,83,43,0.35)]"
                        : "border border-white/15 bg-white/5 text-cream/80 hover:border-orange/60 hover:text-white"
                    }`}
                  >
                    {cat} <span className="ml-1 opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={category}
            className="mt-10 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredWorks.map((work, idx) => (
              <TiltWorkCard
                key={work.id}
                work={work}
                index={idx}
                onOpen={() => setLightboxWork(work)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. LES 5 FAMILLES DE PRESTATIONS KDS STUDIOS (CAHIER DES CHARGES) */}
      <section id="prestations" className="bg-paper px-4 py-16 text-ink sm:px-6 md:px-8 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              03 — Nos Prestations Audiovisuelles
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-navy md:text-6xl">
              Cinq expertises pour valoriser votre image.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/75 md:text-lg">
              Entreprises, institutions, ONG, marques ou particuliers : chaque prestation
              fait l’objet d’un cadrage précis et de livrables professionnels adaptés à vos
              supports de diffusion.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {studiosServices.map((service, index) => (
              <Reveal
                key={service.num}
                delay={(index % 2) * 90}
                className={index === 4 ? "lg:col-span-2" : ""}
              >
                <article className="flex h-full flex-col justify-between border border-ink/10 bg-white p-6 shadow-[0_14px_38px_rgba(14,33,71,0.06)] sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-3xl text-orange">{service.num}</span>
                      <span className="bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                        KDS Studios
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-3xl text-navy sm:text-4xl">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-orange">{service.subtitle}</p>
                    <p className="mt-4 leading-relaxed text-ink/75">{service.description}</p>

                    <ul className="mt-6 grid gap-2.5 border-t border-ink/10 pt-5 text-sm text-ink/85 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-orange" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/contact?pole=studios&offre=${encodeURIComponent(service.title)}`}
                      className="shine bg-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:bg-orange"
                    >
                      Demander un devis
                    </Link>
                    <a
                      href={whatsappQuoteFor(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-navy/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-colors hover:border-orange hover:text-orange"
                    >
                      Devis rapide WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX CINÉMA PLEIN ÉCRAN AVEC PELLICULE MINIATURES */}
      {lightboxWork ? (
        <div
          className="lightbox fixed inset-0 z-[90] flex flex-col justify-between bg-[#050c1b]/96 p-3 text-cream backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxWork.title}
          onClick={() => setLightboxWork(null)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <span className="bg-orange px-2.5 py-1 font-mono font-semibold text-white">
                {String(lightboxIndex + 1).padStart(2, "0")} / {String(studiosWorks.length).padStart(2, "0")}
              </span>
              <span className="hidden text-cream/75 sm:inline">{lightboxWork.project}</span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={whatsappQuoteFor(`Prestation similaire à : ${lightboxWork.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden bg-orange px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white sm:inline-block"
              >
                Commander ce type de reportage
              </a>
              <button
                type="button"
                onClick={() => setLightboxWork(null)}
                className="border border-white/30 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] hover:border-orange hover:text-orange"
              >
                Fermer ✕
              </button>
            </div>
          </div>

          <div
            className="relative my-2 flex min-h-0 flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Photo précédente"
              onClick={() =>
                setLightboxWork(
                  studiosWorks[(lightboxIndex - 1 + studiosWorks.length) % studiosWorks.length],
                )
              }
              className="absolute left-1 z-10 border border-white/25 bg-navy/80 px-3 py-2 text-lg text-white hover:border-orange sm:left-4 sm:px-4 sm:py-3"
            >
              ←
            </button>

            <img
              key={lightboxWork.id}
              src={lightboxWork.src}
              alt={lightboxWork.title}
              className="lightbox-photo max-h-[66vh] max-w-[88vw] border border-white/15 object-contain shadow-[0_25px_80px_rgba(0,0,0,0.8)] sm:max-h-[70vh]"
            />

            <button
              type="button"
              aria-label="Photo suivante"
              onClick={() =>
                setLightboxWork(studiosWorks[(lightboxIndex + 1) % studiosWorks.length])
              }
              className="absolute right-1 z-10 border border-white/25 bg-navy/80 px-3 py-2 text-lg text-white hover:border-orange sm:right-4 sm:px-4 sm:py-3"
            >
              →
            </button>
          </div>

          <div
            className="mx-auto w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  {lightboxWork.category} · {lightboxWork.year}
                </p>
                <p className="font-serif text-xl text-white sm:text-2xl">{lightboxWork.title}</p>
                <p className="text-xs text-cream/75 sm:text-sm">{lightboxWork.description}</p>
              </div>
            </div>

            {/* Thumbnail dock */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {studiosWorks.map((thumb) => {
                const isCurrent = thumb.id === lightboxWork.id;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxWork(thumb)}
                    className={`h-12 w-18 shrink-0 overflow-hidden border transition-all ${
                      isCurrent
                        ? "scale-105 border-2 border-orange opacity-100"
                        : "border-white/15 opacity-45 hover:opacity-85"
                    }`}
                  >
                    <img src={thumb.src} alt="" className="h-full w-full object-cover object-top" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

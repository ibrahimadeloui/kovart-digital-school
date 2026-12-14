"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { filieres, poles, site, studiosWorks, whatsappFor } from "@/lib/content";
import { Reveal } from "@/components/reveal";

const heroWorlds = [
  {
    badge: "KDS School · Campus Houinvié",
    label: "École",
    title: "7 filières certifiées apprises par la pratique",
    src: "/images/salle.jpg",
    href: "/kds-school",
  },
  {
    badge: "KDS Studios · Télépilotage DJI & FPV",
    label: "Drone",
    title: "Architecture Tata Somba & territoires vus du ciel",
    src: "/images/studios/wt-drone-tata-somba.jpg",
    href: "/realisations",
  },
  {
    badge: "KDS Studios · Portrait & Mode",
    label: "Studio",
    title: "Séances studio haute couture & portraits corporate",
    src: "/images/studios/wt-studio-elegance-royale.jpg",
    href: "/realisations",
  },
  {
    badge: "KDS Studios · Patrimoine & Live",
    label: "Culture",
    title: "Festival des Masques de Porto-Novo & grands concerts",
    src: "/images/studios/wt-festival-zangbeto.jpg",
    href: "/realisations",
  },
  {
    badge: "KDS Studios & Medias · Marques",
    label: "Marques",
    title: "Photographie culinaire, publicitaire & institutionnelle",
    src: "/images/studios/wt-culinaire-dressage-chef.jpg",
    href: "/realisations",
  },
] as const;

export function HomeHeroCinema() {
  const [activeWorld, setActiveWorld] = useState(0);
  const [cursor, setCursor] = useState({ x: 50, y: 40, tiltX: 0, tiltY: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveWorld((prev) => (prev + 1) % heroWorlds.length);
    }, 4400);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = (px / 100 - 0.5) * 2;
    const ny = (py / 100 - 0.5) * 2;
    setCursor({
      x: px,
      y: py,
      tiltX: -ny * 7,
      tiltY: nx * 7,
    });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, tiltX: 0, tiltY: 0 }));
  };

  const current = heroWorlds[activeWorld];

  return (
    <section
      id="accueil"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hero-grid-bg relative overflow-hidden bg-navy text-cream"
    >
      {/* Dynamic cursor spotlight & ambient aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${cursor.x}% ${cursor.y}%, rgba(228, 83, 43, 0.19), transparent 60%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="aurora-orb pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-orange/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="aurora-orb pointer-events-none absolute -right-24 bottom-8 h-[28rem] w-[28rem] rounded-full bg-blue-500/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-10 px-4 pb-14 pt-28 sm:px-6 md:px-8 lg:min-h-[96svh] lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-32">
        {/* Left Typography Column */}
        <div className="lg:col-span-6">
          <div className="hero-line inline-flex flex-wrap items-center gap-2.5 border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
            <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
            <span>Kovart Digital Studios & School</span>
            <span className="text-cream/35">·</span>
            <span className="text-orange">Porto-Novo</span>
          </div>

          <h1 className="mt-6 max-w-[12ch] font-serif text-[clamp(2.7rem,7.2vw,5.9rem)] leading-[0.9] tracking-[-0.035em] text-white">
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

          <span className="bar-grow mt-6 block h-[3px] w-24 bg-orange" />

          <p
            className="hero-line mt-6 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg"
            style={{ animationDelay: "0.45s" }}
          >
            Fondée en 2021 par <strong>Koudousse Moustapha</strong>,{" "}
            <strong>KOVART DIGITAL (KDS)</strong> réunit un studio de production
            audiovisuelle & drone (<strong>KDS Studios</strong>), un centre de formation
            certifié (<strong>KDS School</strong>) et une agence digitale (
            <strong>KDS Medias</strong>).
          </p>

          <div
            className="hero-line mt-8 flex flex-wrap gap-3.5"
            style={{ animationDelay: "0.56s" }}
          >
            <Link
              href="/realisations"
              className="shine bg-orange px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(228,83,43,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Voir nos projets réalisés & Devis
            </Link>
            <Link
              href="/kds-school"
              className="group flex items-center gap-2 border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-orange hover:bg-white/10"
            >
              <span>Découvrir les 7 filières</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="/kds-studios"
              className="flex items-center gap-2 border border-white/20 px-5 py-3.5 text-sm font-semibold text-cream/90 transition-colors hover:border-orange"
            >
              <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
              <span>KDS Studios 3D</span>
            </Link>
          </div>

          <p
            className="hero-line mt-8 text-xs font-medium uppercase tracking-[0.18em] text-cream/60"
            style={{ animationDelay: "0.68s" }}
          >
            Houinvié, Porto-Novo · Inscriptions ouvertes · {site.phoneDisplay}
          </p>
        </div>

        {/* Right 3D Interactive Showreel Stage */}
        <div className="hero-visual perspective-stage relative lg:col-span-6">
          <div
            className="relative mx-auto max-w-2xl transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${cursor.tiltX.toFixed(2)}deg) rotateY(${cursor.tiltY.toFixed(2)}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Floating Badge Top-Left */}
            <div className="badge-float absolute -left-3 -top-5 z-20 hidden border border-white/20 bg-[#081530]/90 px-4 py-2.5 shadow-2xl backdrop-blur-md sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange">
                Distinctions Internationales
              </p>
              <p className="mt-0.5 font-serif text-sm text-white">
                Lauréat UE 2022 · Prix François Sergy 2023
              </p>
            </div>

            {/* Floating Badge Bottom-Right */}
            <div className="badge-float-delayed absolute -bottom-5 -right-3 z-20 hidden border border-orange/45 bg-[#081530]/95 px-4 py-2.5 shadow-2xl backdrop-blur-md sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange">
                Impact Social
              </p>
              <p className="mt-0.5 font-serif text-sm text-white">
                Women Empowerment · 10 bourses / an
              </p>
            </div>

            {/* Main Showcase Card */}
            <div className="overflow-hidden border border-white/20 bg-[#071126] shadow-[0_32px_90px_rgba(0,0,0,0.6)]">
              {/* Interactive World Switcher Tabs */}
              <div className="flex items-center justify-between gap-2 overflow-x-auto border-b border-white/10 bg-[#050d1f] px-3 py-2.5">
                <div className="flex items-center gap-1.5">
                  {heroWorlds.map((world, idx) => {
                    const active = idx === activeWorld;
                    return (
                      <button
                        key={world.label}
                        type="button"
                        onClick={() => setActiveWorld(idx)}
                        className={`px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                          active
                            ? "bg-orange text-white"
                            : "text-cream/65 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {world.label}
                      </button>
                    );
                  })}
                </div>
                <span className="hidden font-mono text-[11px] text-cream/55 sm:inline">
                  0{activeWorld + 1} / 0{heroWorlds.length}
                </span>
              </div>

              {/* Crossfading Ken Burns Frame */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#050d1f]">
                {heroWorlds.map((world, idx) => (
                  <img
                    key={world.src}
                    src={world.src}
                    alt={world.title}
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-1000 ${
                      idx === activeWorld ? "ken-burns opacity-100" : "opacity-0"
                    }`}
                  />
                ))}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050c1c] via-[#050c1c]/75 to-transparent p-5 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange">
                    {current.badge}
                  </p>
                  <div className="mt-1 flex items-end justify-between gap-4">
                    <p className="font-serif text-xl leading-snug text-white sm:text-2xl">
                      {current.title}
                    </p>
                    <Link
                      href={current.href}
                      className="shrink-0 border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-orange hover:bg-orange"
                    >
                      Voir →
                    </Link>
                  </div>
                </div>
              </div>

              {/* Animated Progress Sweep */}
              <div className="h-1 w-full bg-white/10">
                <div key={activeWorld} className="stage-progress h-full w-full bg-orange" />
              </div>
            </div>
          </div>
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
              className="group relative flex h-full flex-col justify-between overflow-hidden border border-ink/10 bg-white p-7 shadow-[0_16px_42px_rgba(14,33,71,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-orange/60 hover:shadow-[0_28px_65px_rgba(14,33,71,0.16)]"
            >
              {/* Cursor-following warm spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHovered ? 1 : 0,
                  background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(228, 83, 43, 0.11), transparent 65%)`,
                }}
              />

              <div className="relative z-10">
                <div className="mb-5 aspect-[16/9] w-full overflow-hidden bg-navy">
                  <img
                    src={bgImg}
                    alt={pole.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-orange transition-transform duration-300 group-hover:translate-x-1">
                    {pole.num}
                  </span>
                  <span className="bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                    {pole.tag}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-3xl text-navy sm:text-4xl">{pole.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{pole.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-ink/10 pt-4 text-xs font-medium text-navy">
                  {pole.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-orange" />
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

export function HomeStudiosShowreelSection() {
  const rowOne = [...studiosWorks.slice(0, 10), ...studiosWorks.slice(0, 10)];
  const rowTwo = [...studiosWorks.slice(10, 20), ...studiosWorks.slice(10, 20)];

  return (
    <section className="studio-glow overflow-hidden py-16 text-cream lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
              02 — KDS Studios · Réalisations Authentiques
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.03] tracking-[-0.03em] text-white md:text-6xl">
              Du drone aérien aux plus grandes scènes du Bénin.
            </h2>
            <p className="mt-4 text-cream/80">
              Prises de vues aériennes DJI, séances studio haute couture, Festival des Masques
              de Porto-Novo, mariages, photographie culinaire et BeninBee : explorez nos
              productions réelles en mouvement.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/realisations"
                className="shine inline-flex items-center gap-2 bg-orange px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(228,83,43,0.35)]"
              >
                Voir les 10 projets clients & Demander un devis →
              </Link>
              <Link
                href="/kds-studios"
                className="inline-flex items-center gap-2 border border-white/30 bg-white/5 px-5 py-4 text-sm font-semibold text-white hover:border-orange"
              >
                Galerie 3D KDS Studios
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Dual Counter-Scrolling Parallax Rows */}
      <div className="mt-12 space-y-5">
        <div className="filmstrip-left pl-4">
          {rowOne.map((work, idx) => (
            <Link
              key={`home-r1-${work.id}-${idx}`}
              href="/realisations"
              className="group relative h-56 w-80 shrink-0 overflow-hidden border border-white/15 bg-[#071126] shadow-xl sm:h-64 sm:w-96"
            >
              <img
                src={work.src}
                alt={work.title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050c1c] via-[#050c1c]/30 to-transparent" />
              <span className="absolute left-3.5 top-3 bg-navy/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-orange backdrop-blur-sm">
                {work.category}
              </span>
              <div className="absolute inset-x-4 bottom-3.5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-cream/70">
                  {work.project}
                </p>
                <h3 className="mt-0.5 truncate font-serif text-lg text-white group-hover:text-orange sm:text-xl">
                  {work.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="filmstrip-right pl-4">
          {rowTwo.map((work, idx) => (
            <Link
              key={`home-r2-${work.id}-${idx}`}
              href="/realisations"
              className="group relative h-56 w-80 shrink-0 overflow-hidden border border-white/15 bg-[#071126] shadow-xl sm:h-64 sm:w-96"
            >
              <img
                src={work.src}
                alt={work.title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050c1c] via-[#050c1c]/30 to-transparent" />
              <span className="absolute left-3.5 top-3 bg-navy/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-orange backdrop-blur-sm">
                {work.category}
              </span>
              <div className="absolute inset-x-4 bottom-3.5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-cream/70">
                  {work.project}
                </p>
                <h3 className="mt-0.5 truncate font-serif text-lg text-white group-hover:text-orange sm:text-xl">
                  {work.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InteractiveFilieresExplorer() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = filieres[selectedIdx];

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Interactive List */}
      <ol className="border-b border-ink/10 lg:col-span-7">
        {filieres.map((item, index) => {
          const active = index === selectedIdx;
          return (
            <li
              key={item.num}
              onMouseEnter={() => setSelectedIdx(index)}
              onFocus={() => setSelectedIdx(index)}
              onClick={() => setSelectedIdx(index)}
              className={`cursor-pointer border-t border-ink/10 px-4 py-5 transition-all duration-300 sm:px-5 ${
                active ? "border-l-4 border-l-orange bg-white shadow-sm" : "hover:bg-white/60"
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
                    <h3
                      className={`font-serif text-2xl tracking-[-0.02em] transition-transform duration-300 md:text-3xl ${
                        active ? "translate-x-1 text-navy" : "text-navy/85"
                      }`}
                    >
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

                  <p className="mt-1.5 max-w-xl text-sm text-ink/75 sm:text-base">{item.text}</p>

                  {active ? (
                    <div className="mt-4 space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.modules.map((mod) => (
                          <span
                            key={mod}
                            className="bg-cream px-2.5 py-1 text-xs font-medium text-navy"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-4 pt-1">
                        <Link
                          href={`/contact?pole=school&offre=${encodeURIComponent(item.title)}`}
                          className="bg-orange px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                        >
                          Se préinscrire
                        </Link>
                        <a
                          href={whatsappFor(item.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-navy/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:border-orange hover:text-orange"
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

      {/* Sticky Live Crossfading Visual Preview */}
      <div className="lg:sticky lg:top-28 lg:col-span-5">
        <div className="overflow-hidden border border-ink/10 bg-navy text-cream shadow-[0_24px_60px_rgba(14,33,71,0.16)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#071126]">
            {filieres.map((item, idx) => (
              <img
                key={item.num}
                src={item.previewSrc}
                alt={item.previewCaption}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ${
                  idx === selectedIdx ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              />
            ))}
            <span className="absolute left-4 top-4 bg-orange px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-white">
              Filière {current.num} / 07
            </span>
          </div>
          <div className="p-6">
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

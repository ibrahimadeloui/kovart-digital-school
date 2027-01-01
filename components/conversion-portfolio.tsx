"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  portfolioProjects,
  portfolioSectors,
  site,
  type PortfolioProject,
  type PortfolioSector,
} from "@/lib/content";
import { UncroppedStageImage } from "@/components/full-image";
import { Reveal } from "@/components/reveal";

const clientProfiles = [
  "Entreprise / Marque",
  "Institution / ONG",
  "Immobilier / Hôtel / Restaurant",
  "Organisateur d’événement / Spectacle",
  "Particulier / Mariage & Cérémonie",
] as const;

const serviceOptions = [
  "Photographie professionnelle",
  "Production vidéo / Film",
  "Prises de vues Drone (DJI / FPV)",
  "Portraits Corporate / Studio",
  "Identité visuelle & Graphisme",
  "Couverture médiatique & Réseaux sociaux",
] as const;

function ProjectCaseCard({
  project,
  onSelectForQuote,
  onOpenLightbox,
}: {
  project: PortfolioProject;
  onSelectForQuote: (proj: PortfolioProject) => void;
  onOpenLightbox: (proj: PortfolioProject, photoIndex: number) => void;
}) {
  const [activePhoto, setActivePhoto] = useState(0);
  const currentImg = project.gallery[activePhoto] ?? project.gallery[0];

  const whatsappSimilarUrl =
    `https://wa.me/${site.whatsappNumber}?text=` +
    encodeURIComponent(
      `Bonjour KOVART DIGITAL STUDIOS, j’ai découvert votre projet « ${project.title} » dans votre portfolio et je souhaite un devis pour une prestation similaire (${project.recommendedOffer}).`,
    );

  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_20px_55px_rgba(14,33,71,0.07)] transition-shadow duration-500 hover:shadow-[0_28px_75px_rgba(14,33,71,0.14)] sm:rounded-3xl">
      <div className="grid min-w-0 lg:grid-cols-12">
        {/* LEFT: MULTI-PHOTO INTERACTIVE PROJECT GALLERY (100% RESPONSIVE & UNCROPPED) */}
        <div className="flex min-w-0 flex-col justify-between bg-[#08132b] p-3.5 text-cream sm:p-5 lg:col-span-6">
          {/* Header badges above image so zero text covers the photo */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-orange px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white sm:text-[11px]">
              Projet {project.num} · {project.gallery.length} photos
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream sm:text-[11px]">
              {project.year}
            </span>
          </div>

          <div
            className="group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-[#050c1c] sm:rounded-2xl"
            onClick={() => onOpenLightbox(project, activePhoto)}
          >
            <img
              key={currentImg.src}
              src={currentImg.src}
              alt={`${project.title} — ${currentImg.caption}`}
              loading="lazy"
              className="mx-auto block h-auto max-h-[340px] w-full rounded-xl object-contain transition-transform duration-700 group-hover:scale-103 sm:max-h-[430px]"
            />

            {project.gallery.length > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="Photo précédente du projet"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePhoto(
                      (prev) => (prev - 1 + project.gallery.length) % project.gallery.length,
                    );
                  }}
                  className="absolute left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy/85 text-xs text-white backdrop-blur-sm transition-colors hover:border-orange hover:bg-orange sm:h-9 sm:w-9 sm:text-sm"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Photo suivante du projet"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePhoto((prev) => (prev + 1) % project.gallery.length);
                  }}
                  className="absolute right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy/85 text-xs text-white backdrop-blur-sm transition-colors hover:border-orange hover:bg-orange sm:h-9 sm:w-9 sm:text-sm"
                >
                  →
                </button>
              </>
            ) : null}
          </div>

          {/* Caption & Fullscreen cleanly below photo (never covering image!) */}
          <div className="mt-3 flex min-w-0 flex-wrap items-center justify-between gap-2">
            <p className="min-w-0 flex-1 text-xs leading-snug text-cream/85 break-words">
              {currentImg.caption}
            </p>
            <button
              type="button"
              onClick={() => onOpenLightbox(project, activePhoto)}
              className="shrink-0 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:border-orange hover:bg-orange"
            >
              Plein écran ⤢
            </button>
          </div>

          {/* Responsive Wrapping Thumbnail Grid (ZERO horizontal overflow!) */}
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 sm:grid-cols-6">
            {project.gallery.map((img, idx) => {
              const isSelected = idx === activePhoto;
              return (
                <button
                  key={`${project.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActivePhoto(idx)}
                  aria-label={`Voir illustration ${idx + 1}`}
                  className={`flex h-14 w-full items-center justify-center overflow-hidden rounded-xl border bg-[#050c1c] p-0.5 transition-all ${
                    isSelected
                      ? "border-2 border-orange ring-2 ring-orange/30 opacity-100"
                      : "border-white/15 opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.src}
                    alt=""
                    loading="lazy"
                    className="max-h-full max-w-full rounded-lg object-contain"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: PERSUASIVE CASE STUDY & CONVERSION ENGINE */}
        <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.15em]">
              <span className="text-orange">{project.sector}</span>
              <span className="text-ink/50">{project.location}</span>
            </div>

            <h3 className="mt-2.5 font-serif text-2xl leading-tight text-navy sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-navy/65">
              Client / Contexte : {project.client}
            </p>

            <p className="mt-3.5 text-sm leading-relaxed text-ink/80">{project.summary}</p>

            {/* Case Study 3-Step Proof: Besoin -> Solution KDS -> Impact */}
            <div className="mt-5 grid gap-3 border-y border-ink/10 py-4 text-xs leading-relaxed sm:grid-cols-3">
              <div className="bg-paper p-3">
                <p className="font-semibold uppercase tracking-[0.14em] text-navy">
                  1. Le défi
                </p>
                <p className="mt-1 text-ink/75">{project.challenge}</p>
              </div>
              <div className="bg-paper p-3">
                <p className="font-semibold uppercase tracking-[0.14em] text-orange">
                  2. Réponse KDS
                </p>
                <p className="mt-1 text-ink/75">{project.solution}</p>
              </div>
              <div className="bg-cream/70 p-3">
                <p className="font-semibold uppercase tracking-[0.14em] text-navy">
                  3. Résultat client
                </p>
                <p className="mt-1 font-medium text-navy/90">{project.result}</p>
              </div>
            </div>

            {/* Deliverables Tags */}
            <div className="mt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-ink/55">
                Livrables réalisés sur ce projet :
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.deliverables.map((deliv) => (
                  <li
                    key={deliv}
                    className="inline-flex items-center gap-1.5 border border-ink/10 bg-paper px-2.5 py-1 text-xs font-medium text-navy"
                  >
                    <span className="text-orange">✓</span>
                    {deliv}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct Conversion CTAs */}
          <div className="mt-6 flex flex-col gap-2.5 border-t border-ink/10 pt-5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onSelectForQuote(project)}
              className="shine flex-1 rounded-xl bg-orange px-5 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-[0_12px_28px_rgba(228,83,43,0.28)] transition-transform hover:-translate-y-0.5"
            >
              {project.ctaLabel} →
            </button>
            <a
              href={whatsappSimilarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-navy bg-navy px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:border-orange hover:bg-orange"
            >
              WhatsApp en 1 clic
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ConversionPortfolio({ showHero = true }: { showHero?: boolean }) {
  const [sector, setSector] = useState<PortfolioSector>("Tous les projets");
  const [lightboxState, setLightboxState] = useState<{
    project: PortfolioProject;
    photoIdx: number;
  } | null>(null);

  // Quick-Quote Configurator State
  const [profile, setProfile] = useState<string>(clientProfiles[0]);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Photographie professionnelle",
  ]);
  const [inspiredBy, setInspiredBy] = useState<string>("");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [projectDate, setProjectDate] = useState("");
  const [projectDetails, setProjectDetails] = useState("");
  const [sentBrief, setSentBrief] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (sector === "Tous les projets") return portfolioProjects;
    return portfolioProjects.filter((p) => p.sector === sector);
  }, [sector]);

  const handleSelectProjectForQuote = (proj: PortfolioProject) => {
    setInspiredBy(`${proj.title} (${proj.recommendedOffer})`);
    if (proj.sector === "Drone, Immobilier & Territoire") {
      setProfile("Immobilier / Hôtel / Restaurant");
      setSelectedServices(["Prises de vues Drone (DJI / FPV)", "Photographie professionnelle"]);
    } else if (proj.sector === "Entreprises, Institutions & ONG") {
      setProfile("Institution / ONG");
      setSelectedServices(["Photographie professionnelle", "Couverture médiatique & Réseaux sociaux"]);
    } else if (proj.sector === "Marques, Pub & Restauration") {
      setProfile("Immobilier / Hôtel / Restaurant");
      setSelectedServices(["Photographie professionnelle", "Production vidéo / Film"]);
    } else if (proj.sector === "Grands Événements & Concerts") {
      setProfile("Organisateur d’événement / Spectacle");
      setSelectedServices(["Photographie professionnelle", "Production vidéo / Film"]);
    } else if (proj.sector === "Studio, Corporate & Portraits") {
      setProfile("Entreprise / Marque");
      setSelectedServices(["Portraits Corporate / Studio"]);
    } else if (proj.sector === "Mariages & Cérémonies") {
      setProfile("Particulier / Mariage & Cérémonie");
      setSelectedServices(["Photographie professionnelle", "Production vidéo / Film"]);
    }

    const el = document.getElementById("devis-express");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((item) => item !== srv) : [...prev, srv],
    );
  };

  const handleQuickQuoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      "Bonjour KOVART DIGITAL STUDIOS, je souhaite obtenir un devis personnalisé :",
      `• Profil : ${profile}`,
      `• Prestations souhaitées : ${selectedServices.join(", ") || "Conseil sur mesure"}`,
      inspiredBy ? `• Projet de référence choisi : ${inspiredBy}` : null,
      `• Nom & Contact : ${clientName} (${clientPhone})`,
      projectDate ? `• Date / Lieu prévus : ${projectDate}` : null,
      projectDetails ? `• Détails du projet : ${projectDetails}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    setSentBrief(text);
    window.open(
      `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  useEffect(() => {
    if (!lightboxState) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxState(null);
      if (e.key === "ArrowRight") {
        setLightboxState((curr) =>
          curr
            ? {
                ...curr,
                photoIdx: (curr.photoIdx + 1) % curr.project.gallery.length,
              }
            : null,
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxState((curr) =>
          curr
            ? {
                ...curr,
                photoIdx:
                  (curr.photoIdx - 1 + curr.project.gallery.length) %
                  curr.project.gallery.length,
              }
            : null,
        );
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxState]);

  return (
    <>
      {/* 1. CONVERSION HERO (IF STANDALONE PAGE) */}
      {showHero ? (
        <section className="studio-glow relative overflow-hidden pt-28 pb-16 text-cream lg:pt-36 lg:pb-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="hero-line inline-flex flex-wrap items-center gap-2.5 border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream">
                  <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
                  <span>Portfolio Officiel & Études de Cas · KDS Studios</span>
                </div>

                <h1
                  className="hero-line mt-5 font-serif text-[clamp(2.5rem,6vw,5.3rem)] leading-[0.94] tracking-[-0.035em] text-white"
                  style={{ animationDelay: "0.08s" }}
                >
                  Des preuves concrètes.{" "}
                  <span className="text-orange italic">Votre image sublimée.</span>
                </h1>

                <p
                  className="hero-line mt-5 max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg"
                  style={{ animationDelay: "0.18s" }}
                >
                  Ne choisissez pas votre partenaire audiovisuel au hasard. Découvrez{" "}
                  <strong>{portfolioProjects.length} projets réels</strong> livrés par{" "}
                  <strong>Kovart Digital Studios</strong> pour des institutions, événements
                  nationaux, entreprises, restaurants et familles — puis configurez votre
                  propre devis en moins de 60 secondes.
                </p>

                <div
                  className="hero-line mt-8 flex flex-wrap gap-3.5"
                  style={{ animationDelay: "0.28s" }}
                >
                  <a
                    href="#devis-express"
                    className="shine bg-orange px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(228,83,43,0.38)]"
                  >
                    Obtenir mon devis gratuit sous 24h →
                  </a>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white/30 bg-white/5 px-6 py-4 text-sm font-semibold text-white hover:border-orange"
                  >
                    Parler à un conseiller ({site.phoneDisplay})
                  </a>
                </div>
              </div>

              {/* Authority & Conversion Trust Card */}
              <div className="hero-visual lg:col-span-4">
                <div className="border border-orange/45 bg-[#081530]/90 p-6 shadow-2xl backdrop-blur-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                    Garanties KDS Studios
                  </p>
                  <ul className="mt-4 space-y-3.5 text-sm text-cream/90">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-bold text-orange">✓</span>
                      <span>
                        Direction primée : <strong>Prix Meilleur Photographe UE 2022</strong>{" "}
                        & <strong>Prix International François Sergy 2023</strong>
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-bold text-orange">✓</span>
                      <span>
                        Équipement complet : <strong>Studio pro, 4K, Drones DJI & FPV</strong>
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-bold text-orange">✓</span>
                      <span>
                        Livrables triés, retouchés et optimisés pour{" "}
                        <strong>vos ventes et votre communication</strong>
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-bold text-orange">✓</span>
                      <span>
                        Devis clair et réponse personnalisée en{" "}
                        <strong>moins de 24 heures</strong>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* 2. FILTERABLE CLIENT PROJECTS / CASE STUDIES */}
      <section id="etudes-de-cas" className="bg-paper px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
                Portfolio & Références Clients
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-tight tracking-[-0.03em] text-navy md:text-6xl">
                {portfolioProjects.length} projets réalisés par nos équipes.
              </h2>
              <p className="mt-3 max-w-2xl text-ink/75">
                Filtrez par secteur d’activité, parcourez les galeries photos de chaque mission
                et cliquez sur le projet qui ressemble au vôtre pour demander une proposition
                adaptée.
              </p>
            </div>

            <a
              href="#devis-express"
              className="shrink-0 self-start border border-navy bg-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:border-orange hover:bg-orange lg:self-end"
            >
              Simuler mon budget / devis ↓
            </a>
          </div>

          {/* Sector Filter Buttons */}
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrer par secteur client"
          >
            {portfolioSectors.map((sec) => {
              const count =
                sec === "Tous les projets"
                  ? portfolioProjects.length
                  : portfolioProjects.filter((p) => p.sector === sec).length;
              const active = sector === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSector(sec)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                    active
                      ? "bg-orange text-white shadow-[0_10px_25px_rgba(228,83,43,0.3)]"
                      : "border border-ink/15 bg-white text-navy hover:border-orange"
                  }`}
                >
                  {sec} <span className="ml-1 opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Case Study Cards List */}
          <div className="mt-10 space-y-10">
            {filteredProjects.map((proj) => (
              <Reveal key={proj.id}>
                <ProjectCaseCard
                  project={proj}
                  onSelectForQuote={handleSelectProjectForQuote}
                  onOpenLightbox={(p, idx) => setLightboxState({ project: p, photoIdx: idx })}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. REASSURANCE & PROCESS ("COMMENT NOUS TRANSFORMONS VOTRE PROJET EN SUCCÈS") */}
      <section className="border-y border-ink/10 bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Méthode KDS Studios
            </p>
            <h2 className="mt-2 font-serif text-3xl text-navy sm:text-5xl">
              De votre idée à la livraison, en 4 étapes simples.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "01",
                "Brief & Cadrage gratuit",
                "Nous analysons votre objectif commercial, votre cible, la date et les supports sur lesquels vos images seront diffusées.",
              ],
              [
                "02",
                "Devis clair sous 24h",
                "Vous recevez une proposition structurée détaillant l’équipe, le matériel (studio, 4K, drone) et les livrables exacts.",
              ],
              [
                "03",
                "Production sur le terrain",
                "Nos photographes, vidéastes et télépilotes assurent la captation avec rigueur, discrétion et direction artistique.",
              ],
              [
                "04",
                "Postproduction & Livraison",
                "Tri, étalonnage colorimétrique professionnel et remise de vos fichiers HD prêts à publier et à convertir.",
              ],
            ].map(([num, title, desc], idx) => (
              <Reveal key={num} delay={idx * 75}>
                <div className="h-full border border-ink/10 bg-white p-6">
                  <span className="font-serif text-3xl text-orange">{num}</span>
                  <h3 className="mt-3 font-serif text-2xl text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONFIGURATEUR DE DEVIS EXPRESS (HIGH-CONVERSION EMBEDDED FUNNEL) */}
      <section
        id="devis-express"
        className="bg-navy px-4 py-16 text-cream sm:px-6 md:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              Passer à l’action · Sans engagement
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-white sm:text-5xl">
              Configurez votre projet en 60 secondes.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream/80">
              Indiquez votre profil et les prestations souhaitées : un responsable de
              production <strong>Kovart Digital Studios</strong> vous répond avec une
              estimation adaptée à votre besoin.
            </p>

            {inspiredBy ? (
              <div className="mt-6 border-l-4 border-orange bg-white/10 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Projet de référence sélectionné
                </p>
                <p className="mt-1 font-serif text-lg text-white">{inspiredBy}</p>
              </div>
            ) : null}

            <div className="mt-8 space-y-3 border-t border-white/15 pt-6 text-sm text-cream/80">
              <p>
                <strong className="text-white">Ligne directe :</strong>{" "}
                <a href={`tel:${site.phoneTel}`} className="text-orange underline">
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <strong className="text-white">E-mail :</strong>{" "}
                <a href={site.mailto} className="break-all text-orange underline">
                  {site.email}
                </a>
              </p>
              <p>
                <strong className="text-white">Studio & Siège :</strong>{" "}
                {site.address.join(" — ")}
              </p>
            </div>
          </div>

          <div className="border border-white/15 bg-white p-6 text-ink shadow-2xl sm:p-8 lg:col-span-7">
            {sentBrief ? (
              <div className="mb-6 border-l-4 border-orange bg-cream p-4 text-navy">
                <p className="font-serif text-xl font-semibold">
                  Votre demande est prête sur WhatsApp !
                </p>
                <p className="mt-1 text-xs text-ink/80">
                  Si la fenêtre WhatsApp ne s’est pas ouverte automatiquement, cliquez sur le
                  bouton ci-dessous :
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(sentBrief)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-orange px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                  >
                    Envoyer sur WhatsApp ({site.phoneDisplay})
                  </a>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent("Devis Express KDS")}&body=${encodeURIComponent(sentBrief)}`}
                    className="inline-block border border-navy/30 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:border-orange hover:text-orange"
                  >
                    Envoyer par e-mail
                  </a>
                </div>
              </div>
            ) : null}

            <form onSubmit={handleQuickQuoteSubmit} className="space-y-6">
              {/* Step 1: Profile */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                  1. Quel est votre profil ?
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {clientProfiles.map((p) => {
                    const active = profile === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setProfile(p)}
                        className={`px-3.5 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-navy text-cream"
                            : "border border-ink/15 bg-paper text-navy hover:border-orange"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Services */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                  2. De quelles prestations avez-vous besoin ? (plusieurs choix possibles)
                </p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {serviceOptions.map((srv) => {
                    const checked = selectedServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleService(srv)}
                        className={`flex items-center gap-2 border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                          checked
                            ? "border-orange bg-orange/10 text-navy"
                            : "border-ink/15 bg-paper text-ink/80 hover:border-navy"
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center text-[10px] ${
                            checked ? "bg-orange text-white" : "border border-ink/30 bg-white"
                          }`}
                        >
                          {checked ? "✓" : ""}
                        </span>
                        <span>{srv}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                    Votre nom ou structure *
                  </span>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ex. : Cabinet / Restaurant / M. & Mme..."
                    className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                    Téléphone / WhatsApp *
                  </span>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+229 01 ..."
                    className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                    Date ou période & Ville
                  </span>
                  <input
                    type="text"
                    value={projectDate}
                    onChange={(e) => setProjectDate(e.target.value)}
                    placeholder="Ex. : Porto-Novo / Cotonou — Mois prochain"
                    className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                    Objectif principal
                  </span>
                  <input
                    type="text"
                    value={projectDetails}
                    onChange={(e) => setProjectDetails(e.target.value)}
                    placeholder="Ex. : Attirer plus de clients, couvrir un gala..."
                    className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="shine bg-orange px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-[0_14px_34px_rgba(228,83,43,0.32)]"
                >
                  Recevoir mon devis personnalisé →
                </button>
                <Link
                  href="/contact"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-navy underline decoration-orange underline-offset-4"
                >
                  Formulaire détaillé complet
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* PROJECT ALBUM FULLSCREEN LIGHTBOX WITH DIRECT CONVERSION CTA */}
      {lightboxState ? (
        <div
          className="lightbox fixed inset-0 z-[95] flex flex-col justify-between bg-[#050c1b]/96 p-3 text-cream backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxState.project.title}
          onClick={() => setLightboxState(null)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
                Projet {lightboxState.project.num} · {lightboxState.project.sector}
              </p>
              <p className="font-serif text-lg text-white sm:text-2xl">
                {lightboxState.project.title}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const p = lightboxState.project;
                  setLightboxState(null);
                  handleSelectProjectForQuote(p);
                }}
                className="hidden bg-orange px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white sm:inline-block"
              >
                Demander un devis similaire →
              </button>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                className="border border-white/30 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] hover:border-orange"
              >
                Fermer ✕
              </button>
            </div>
          </div>

          <div
            className="relative my-2 flex min-h-0 flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxState.project.gallery.length > 1 ? (
              <button
                type="button"
                aria-label="Illustration précédente"
                onClick={() =>
                  setLightboxState((curr) =>
                    curr
                      ? {
                          ...curr,
                          photoIdx:
                            (curr.photoIdx - 1 + curr.project.gallery.length) %
                            curr.project.gallery.length,
                        }
                      : null,
                  )
                }
                className="absolute left-2 z-10 border border-white/25 bg-navy/85 px-3.5 py-2.5 text-lg text-white hover:border-orange sm:left-4"
              >
                ←
              </button>
            ) : null}

            <img
              key={lightboxState.project.gallery[lightboxState.photoIdx].src}
              src={lightboxState.project.gallery[lightboxState.photoIdx].src}
              alt={lightboxState.project.gallery[lightboxState.photoIdx].caption}
              className="lightbox-photo max-h-[68vh] max-w-[88vw] border border-white/15 object-contain shadow-2xl"
            />

            {lightboxState.project.gallery.length > 1 ? (
              <button
                type="button"
                aria-label="Illustration suivante"
                onClick={() =>
                  setLightboxState((curr) =>
                    curr
                      ? {
                          ...curr,
                          photoIdx: (curr.photoIdx + 1) % curr.project.gallery.length,
                        }
                      : null,
                  )
                }
                className="absolute right-2 z-10 border border-white/25 bg-navy/85 px-3.5 py-2.5 text-lg text-white hover:border-orange sm:right-4"
              >
                →
              </button>
            ) : null}
          </div>

          <div
            className="mx-auto w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-3 text-sm text-cream/85">
              {lightboxState.project.gallery[lightboxState.photoIdx].caption} (
              {lightboxState.photoIdx + 1} / {lightboxState.project.gallery.length})
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {lightboxState.project.gallery.map((g, idx) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() =>
                    setLightboxState((curr) => (curr ? { ...curr, photoIdx: idx } : null))
                  }
                  className={`h-14 w-20 shrink-0 overflow-hidden border ${
                    idx === lightboxState.photoIdx
                      ? "border-2 border-orange opacity-100"
                      : "border-white/20 opacity-45 hover:opacity-85"
                  }`}
                >
                  <img src={g.src} alt="" className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

import Link from "next/link";
import {
  ceoBio,
  filieres,
  kdsActivities,
  packsPhares,
  poles,
  site,
  studiosWorks,
  whatsappFor,
  whatsappQuoteFor,
} from "@/lib/content";
import { Gallery } from "@/components/gallery";
import { ImageRail } from "@/components/image-rail";
import { Reveal } from "@/components/reveal";

const ticker = [
  "KDS Studios",
  "KDS School",
  "KDS Medias",
  "Photographie",
  "Production Vidéo",
  "Drone Stabilisé & FPV",
  "Design Graphique",
  "Développement Web",
  "Community Management",
];

function FullPhoto({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="shot w-full min-w-0 bg-white">
      <img src={src} alt={alt} className="shot-photo" />
      <figcaption className="px-4 py-3 text-sm font-medium text-navy">{caption}</figcaption>
    </figure>
  );
}

export function HomePage() {
  const studioPreview = studiosWorks.slice(0, 6);
  const recentActivities = kdsActivities.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section id="accueil" className="overflow-hidden bg-navy text-cream">
        <div className="mx-auto grid max-w-[1440px] items-end gap-8 px-4 pb-12 pt-28 sm:px-6 md:px-8 lg:min-h-[96svh] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pb-16 lg:pt-32">
          <div>
            <p className="hero-line text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              Kovart Digital Studios & School · Porto-Novo
            </p>
            <h1 className="mt-5 max-w-[12ch] font-serif text-[clamp(2.6rem,7.5vw,6rem)] leading-[0.9] tracking-[-0.035em] text-white">
              <span className="hero-line block" style={{ animationDelay: "0.08s" }}>
                Quand l’avenir
              </span>
              <span className="hero-line block" style={{ animationDelay: "0.18s" }}>
                vous ouvre
              </span>
              <span className="hero-line block italic text-orange" style={{ animationDelay: "0.28s" }}>
                ses portes.
              </span>
            </h1>
            <span
              className="hero-line mt-6 block h-[3px] w-16 bg-orange"
              style={{ animationDelay: "0.4s" }}
            />
            <p
              className="hero-line mt-6 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg"
              style={{ animationDelay: "0.48s" }}
            >
              Créée en 2021 à Porto-Novo, <strong>KOVART DIGITAL (KDS)</strong> réunit{" "}
              <strong>KDS Studios</strong> (production audiovisuelle & drone),{" "}
              <strong>KDS School</strong> (formations certifiées aux métiers créatifs) et{" "}
              <strong>KDS Medias</strong> (communication digitale).
            </p>
            <div
              className="hero-line mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: "0.58s" }}
            >
              <Link
                href="/kds-school"
                className="shine bg-orange px-5 py-3.5 text-sm font-semibold text-white sm:px-6"
              >
                Découvrir les formations
              </Link>
              <Link
                href="/kds-studios"
                className="flex items-center gap-2 border border-white/30 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-orange sm:px-6"
              >
                <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
                Explorer KDS Studios
              </Link>
              <Link
                href="/contact"
                className="border border-white/20 px-5 py-3.5 text-sm font-semibold text-cream/90 hover:border-white sm:px-6"
              >
                Demander un devis
              </Link>
            </div>
            <p
              className="hero-line mt-8 text-xs font-medium uppercase tracking-[0.18em] text-cream/55"
              style={{ animationDelay: "0.7s" }}
            >
              Inscriptions ouvertes · Productions Photo, Vidéo & Drone · {site.phoneDisplay}
            </p>
          </div>

          <div className="hero-visual min-w-0">
            <FullPhoto
              src="/images/salle.jpg"
              alt="Salle de cours Kovart Digital School au quartier Houinvié, à Porto-Novo."
              caption="Kovart Digital School — Quartier Houinvié, en face de l’EPP Houinvié-Djassin."
            />
          </div>
        </div>
      </section>

      {/* TICKER */}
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

      {/* 01 — LES 3 PÔLES COMPLÉMENTAIRES */}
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

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {poles.map((pole, idx) => (
              <Reveal key={pole.slug} delay={idx * 90}>
                <article className="flex h-full flex-col justify-between border border-ink/10 bg-white p-7 shadow-[0_14px_35px_rgba(14,33,71,0.05)] transition-transform duration-500 hover:-translate-y-1.5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-3xl text-orange">{pole.num}</span>
                      <span className="bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                        {pole.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-3xl text-navy sm:text-4xl">{pole.name}</h3>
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
                    className="mt-7 inline-flex items-center justify-between border-t border-ink/10 pt-4 text-sm font-semibold text-navy hover:text-orange"
                  >
                    <span>{pole.cta}</span>
                    <span>→</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — APERÇU SPECTACULAIRE KDS STUDIOS */}
      <section className="studio-glow overflow-hidden px-4 py-16 text-cream sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-orange">
                <span className="rec-dot h-2 w-2 rounded-full bg-orange" />
                02 — KDS Studios · Travaux Réalisés
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.03] tracking-[-0.03em] text-white md:text-6xl">
                Des reportages authentiques qui parlent d’eux-mêmes.
              </h2>
              <p className="mt-4 text-cream/80">
                Photographie corporate, conférences, campagnes de sensibilisation, portraits
                en studio et prises de vues drone : plongez dans notre galerie immersive 3D.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <Link
                href="/kds-studios"
                className="shine inline-flex items-center gap-2 bg-orange px-6 py-4 text-sm font-semibold text-white"
              >
                Lancer l’expérience 3D KDS Studios →
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {studioPreview.map((work, idx) => (
              <Reveal key={work.id} delay={(idx % 3) * 80}>
                <Link
                  href="/kds-studios#portfolio"
                  className="group relative block aspect-[16/11] overflow-hidden border border-white/15 bg-[#071126]"
                >
                  <img
                    src={work.src}
                    alt={work.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050c1c] via-[#050c1c]/45 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange">
                      {work.project}
                    </span>
                    <h3 className="mt-1 font-serif text-xl text-white group-hover:text-orange">
                      {work.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — LE FONDATEUR & PDG : KOUDOUSSE MOUSTAPHA */}
      <section id="fondateur" className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <figure className="border-2 border-navy bg-white p-2.5 shadow-[0_24px_60px_rgba(14,33,71,0.14)]">
              <img
                src={ceoBio.portraitSrc}
                alt={ceoBio.portraitAlt}
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="px-3 py-3 text-navy">
                <p className="font-serif text-xl font-semibold">{ceoBio.name}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Fondateur de Kovart Digital Studios · Promoteur de KDS School
                </p>
              </figcaption>
            </figure>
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
              Lauréat du <strong>Prix du meilleur photographe de l’Union européenne au Bénin (2022)</strong>{" "}
              et du <strong>Prix international François Sergy (2023)</strong> en
              photojournalisme, il a initié le programme de bourses{" "}
              <strong>Women Empowerment</strong> (10 jeunes femmes formées gratuitement chaque
              année en photographie, vidéographie et graphisme design).
            </p>

            <blockquote className="mt-6 border-l-4 border-orange bg-white p-5 font-serif text-lg text-navy italic">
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
                className="border border-navy/25 px-6 py-3.5 text-sm font-semibold text-navy hover:border-orange hover:text-orange"
              >
                Programme Women Empowerment
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 — LES 6 PACKS COMMERCIAUX PHARES */}
      <section className="bg-paper px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              04 — Nos Offres Phares
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-[-0.03em] text-navy md:text-6xl">
              Six solutions clés en main.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packsPhares.map((pack, idx) => (
              <Reveal key={pack.num} delay={(idx % 3) * 75}>
                <article className="flex h-full flex-col justify-between border border-ink/10 bg-white p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em]">
                      <span className="text-orange">{pack.pole}</span>
                      <span className="font-serif text-xl text-navy">{pack.num}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl text-navy">{pack.title}</h3>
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

      {/* RAIL D'IMAGES EN MOUVEMENT */}
      <section className="bg-cream py-12 lg:py-16" aria-label="Images de l’école et du studio">
        <div className="mx-auto mb-6 flex max-w-[1440px] items-end justify-between gap-4 px-4 sm:px-6 md:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              En mouvement
            </p>
            <h2 className="mt-2 font-serif text-3xl text-navy md:text-5xl">
              La vie à Kovart Digital.
            </h2>
          </div>
        </div>
        <ImageRail />
      </section>

      {/* 05 — LES 7 FILIÈRES KDS SCHOOL */}
      <section id="filieres" className="px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                05 — Kovart Digital School
              </p>
              <h2 className="mt-4 max-w-[15ch] font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-navy md:text-6xl">
                Sept filières pour bâtir votre métier.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={80}>
              <p className="max-w-md text-ink/75">
                Photographie, vidéographie, design graphique, contenu, community management,
                développement web et pilotage de drone à Houinvié (Porto-Novo).
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            <ol className="border-b border-ink/10 lg:col-span-7">
              {filieres.map((item, index) => (
                <Reveal key={item.num} delay={index * 35}>
                  <li className="group grid gap-2 border-t border-ink/10 py-5 sm:grid-cols-[auto_1fr] sm:gap-6">
                    <span className="font-serif text-2xl text-orange">{item.num}</span>
                    <div>
                      <h3 className="font-serif text-2xl tracking-[-0.02em] text-navy transition-transform duration-500 group-hover:translate-x-1 md:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-sm text-ink/75 sm:text-base">
                        {item.text}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-4">
                        <Link
                          href={`/contact?pole=school&offre=${encodeURIComponent(item.title)}`}
                          className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4"
                        >
                          S’inscrire
                        </Link>
                        <a
                          href={whatsappFor(item.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-ink/65 hover:text-orange"
                        >
                          WhatsApp →
                        </a>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <div className="grid gap-5 lg:col-span-5">
              <Reveal>
                <FullPhoto
                  src="/images/formateur.jpg"
                  alt="Koudousse Moustapha animant un cours à Kovart Digital School."
                  caption="Formation pratique en salle à Houinvié."
                />
              </Reveal>
              <Reveal delay={100}>
                <FullPhoto
                  src="/images/campagne.jpg"
                  alt="Apprenants KDS en photographie, vidéo et création."
                  caption="Apprendre, créer et devenir un pro."
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — ACTIVITÉS RÉCENTES 2024-2025 */}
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
                <article className="flex h-full flex-col justify-between border border-ink/10 bg-white p-5">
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

      {/* 07 — GALERIE */}
      <section id="galerie" className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mb-10 md:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              07 — Galerie
            </p>
            <h2 className="mt-4 max-w-[18ch] font-serif text-4xl tracking-[-0.03em] text-navy md:text-6xl">
              La maison, les cours, les reportages et promotions.
            </h2>
          </Reveal>
          <Gallery />
        </div>
      </section>

      {/* 08 — CONTACT RAPIDE */}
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

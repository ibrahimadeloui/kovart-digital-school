import { filieres, site, whatsappFor } from "@/lib/content";
import { Gallery } from "@/components/gallery";
import { ImageRail } from "@/components/image-rail";
import { Reveal } from "@/components/reveal";

const ticker = [
  "Photographie",
  "Cadrage et montage",
  "Graphisme",
  "Développement web",
  "Community management",
  "Création de contenu",
  "Pilotage de drone",
];

const steps = [
  ["01", "Écrire", "Un message WhatsApp ou un appel suffit pour dire la filière qui vous attire."],
  ["02", "Choisir", "On vous explique le déroulé, en salle, à Houinvié."],
  ["03", "Commencer", "Vous entrez en formation certifiée, matériel et pratique au programme."],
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
  return (
    <>
      <section id="accueil" className="overflow-hidden bg-navy text-cream">
        <div className="grid items-end gap-8 px-4 pb-10 pt-28 sm:px-6 md:px-8 lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-12 lg:pb-16 lg:pt-32">
          <div>
            <p className="hero-line text-xs font-semibold uppercase tracking-[0.22em] text-cream/70">
              Centre de formation · Porto-Novo
            </p>
            <h1 className="mt-5 max-w-[12ch] font-serif text-[clamp(2.6rem,8vw,6.15rem)] leading-[0.9] tracking-[-0.035em]">
              <span className="hero-line block" style={{ animationDelay: "0.08s" }}>
                Quand l’avenir
              </span>
              <span className="hero-line block" style={{ animationDelay: "0.18s" }}>
                vous ouvre
              </span>
              <span className="hero-line block italic" style={{ animationDelay: "0.28s" }}>
                ses portes.
              </span>
            </h1>
            <span className="hero-line mt-6 block h-[3px] w-16 bg-orange" style={{ animationDelay: "0.4s" }} />
            <p
              className="hero-line mt-6 max-w-md text-base leading-relaxed text-cream/80 md:text-lg"
              style={{ animationDelay: "0.48s" }}
            >
              Photographie, cadrage et montage vidéo, graphisme. Kovart Digital School
              forme aux métiers de l’image et du numérique, à Houinvié.
            </p>
            <div className="hero-line mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.58s" }}>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="shine bg-orange px-5 py-3.5 text-sm font-semibold text-white sm:px-6"
              >
                Écrire sur WhatsApp
              </a>
              <a
                href={`tel:${site.phoneTel}`}
                className="border border-white/30 px-5 py-3.5 text-sm font-semibold sm:px-6"
              >
                {site.phoneDisplay}
              </a>
            </div>
            <p
              className="hero-line mt-8 text-xs font-medium uppercase tracking-[0.18em] text-cream/55"
              style={{ animationDelay: "0.7s" }}
            >
              Inscriptions ouvertes · Formations certifiées
            </p>
          </div>

          <div className="hero-visual min-w-0">
            <FullPhoto
              src="/images/salle.jpg"
              alt="Salle de cours Kovart Digital School au quartier Houinvié, à Porto-Novo."
              caption="La salle, en face de l’EPP Houinvié-Djassin."
            />
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-ink/10 bg-cream py-4">
        <div className="ticker" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {ticker.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center px-4 font-serif text-xl text-navy sm:px-5 sm:text-2xl">
                  {item}
                  <span className="ml-4 text-orange sm:ml-5">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="ecole" className="px-4 py-16 sm:px-6 md:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">01 — L’école</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-navy md:text-6xl">
              Un métier, appris en salle.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink/80 md:text-lg">
              Kovart Digital School est un centre de formation professionnelle
              installé à Porto-Novo, au quartier Houinvié. On y apprend l’image et
              le numérique en pratiquant : devant l’appareil, au montage, dans le
              graphisme et sur les outils du web.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/80 md:text-lg">
              La maison, un R+1 gris et blanc, fait face à l’EPP Houinvié-Djassin.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <FullPhoto
              src="/images/formateur.jpg"
              alt="Formateur de Kovart Digital School pendant un cours."
              caption="Le cours, à Houinvié."
            />
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            ["Pratique", "Les séances se tiennent en salle, outils du métier en main."],
            ["Certifié", "Des formations certifiées, pour un savoir-faire que l’on peut montrer."],
            ["Proche", "Une école de quartier, à taille humaine, à Porto-Novo."],
          ].map(([title, text], index) => (
            <Reveal key={title} delay={index * 90}>
              <article className="h-full border border-ink/10 bg-white p-6">
                <h3 className="font-serif text-3xl text-navy">{title}</h3>
                <p className="mt-3 text-ink/75">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-12 lg:py-16" aria-label="Toutes les images de l’école">
        <div className="mb-6 flex items-end justify-between gap-4 px-4 sm:px-6 md:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">En mouvement</p>
            <h2 className="mt-2 font-serif text-3xl text-navy md:text-5xl">Chaque image, en entier.</h2>
          </div>
        </div>
        <ImageRail />
      </section>

      <section id="filieres" className="px-4 py-16 sm:px-6 md:px-8 lg:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">02 — Les filières</p>
            <h2 className="mt-4 max-w-[14ch] font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-navy md:text-6xl">
              Sept portes d’entrée.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={80}>
            <p className="max-w-sm text-ink/75">
              Photographie, vidéo, graphisme, contenu, community management, web et
              drone. Choisissez le métier, on vous dit comment commencer.
            </p>
          </Reveal>
        </div>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <ol className="border-b border-ink/10 lg:col-span-7">
            {filieres.map((item, index) => (
              <Reveal key={item.num} delay={index * 40}>
                <li className="group grid gap-2 border-t border-ink/10 py-6 sm:grid-cols-[auto_1fr] sm:gap-6">
                  <span className="font-serif text-2xl text-navy">{item.num}</span>
                  <div>
                    <h3 className="font-serif text-3xl tracking-[-0.03em] text-navy transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-ink/75">{item.text}</p>
                    <a
                      href={whatsappFor(item.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4"
                    >
                      Se renseigner
                    </a>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="grid gap-5 lg:col-span-5">
            <Reveal>
              <FullPhoto
                src="/images/filieres.jpg"
                alt="Affiche des filières Kovart Digital School."
                caption="Les filières, sur l’affiche de l’école."
              />
            </Reveal>
            <Reveal delay={100}>
              <FullPhoto
                src="/images/atelier.jpg"
                alt="Atelier photographie à Kovart Digital School."
                caption="Atelier photographie."
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grid gap-4 bg-sand px-4 py-12 sm:px-6 md:grid-cols-2 md:px-8 lg:py-16">
        <Reveal>
          <FullPhoto
            src="/images/evenement.jpg"
            alt="Temps fort de Kovart Digital School."
            caption="Un temps fort."
          />
        </Reveal>
        <Reveal delay={120}>
          <FullPhoto
            src="/images/promotion.jpg"
            alt="Promotion de Kovart Digital School."
            caption="Une promotion."
          />
        </Reveal>
      </section>

      <section id="galerie" className="bg-cream px-4 py-16 sm:px-6 md:px-8 lg:py-28">
        <Reveal className="mb-10 md:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">03 — Galerie</p>
          <h2 className="mt-4 max-w-[16ch] font-serif text-4xl tracking-[-0.03em] text-navy md:text-6xl">
            La maison, les cours, les promotions.
          </h2>
          <p className="mt-4 max-w-md text-ink/70">
            Toutes les photos sont montrées en entier. Ouvrez-en une pour la voir en grand.
          </p>
        </Reveal>
        <Gallery />
      </section>

      <section id="inscription" className="px-4 py-16 sm:px-6 md:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">04 — Inscription</p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] text-navy md:text-6xl">
              Trois pas, puis la salle.
            </h2>
            <ol className="mt-8 space-y-6">
              {steps.map(([num, title, text], index) => (
                <Reveal key={num} delay={index * 80}>
                  <li className="grid grid-cols-[auto_1fr] gap-4 border-t border-ink/10 pt-6">
                    <span className="font-serif text-2xl text-orange">{num}</span>
                    <div>
                      <h3 className="font-serif text-3xl text-navy">{title}</h3>
                      <p className="mt-2 text-ink/75">{text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={100}>
            <FullPhoto
              src="/images/campagne.jpg"
              alt="Apprenants KDS en photographie, vidéo et création."
              caption="Apprendre, créer, devenir un pro."
            />
          </Reveal>
        </div>
      </section>

      <section id="contact" className="bg-navy px-4 py-16 text-cream sm:px-6 md:px-8 lg:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">05 — Contact</p>
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="max-w-[12ch] font-serif text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em]">
              Venez, ou écrivez-nous.
            </h2>
            <a
              href={`tel:${site.phoneTel}`}
              className="mt-8 block font-serif text-[clamp(2.4rem,6vw,4.6rem)] tracking-tight text-white"
            >
              {site.phoneDisplay}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="shine bg-orange px-6 py-3.5 text-sm font-semibold text-white"
              >
                WhatsApp
              </a>
              <a
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 px-6 py-3.5 text-sm font-semibold"
              >
                Itinéraire
              </a>
            </div>
          </div>
          <address className="border border-white/15 p-6 not-italic sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/50">Adresse</p>
            <p className="mt-4 font-serif text-3xl leading-snug">{site.address[0]}</p>
            <p className="mt-3 leading-relaxed text-cream/75">
              {site.address[1]}
              <br />
              {site.address[2]}
            </p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-orange">
              Inscriptions ouvertes
            </p>
          </address>
        </div>
      </section>
    </>
  );
}

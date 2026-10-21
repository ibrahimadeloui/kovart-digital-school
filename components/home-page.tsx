import Image from "next/image";
import { filieres, site, whatsappFor } from "@/lib/content";
import { Gallery } from "@/components/gallery";

const ticker = [
  "Photographie",
  "Cadrage et montage",
  "Graphisme",
  "Développement web",
  "Community management",
  "Création de contenu",
  "Pilotage de drone",
];

export function HomePage() {
  return (
    <>
      <section
        id="accueil"
        className="bg-navy text-cream lg:grid lg:min-h-[100svh] lg:grid-cols-[1.15fr_0.85fr]"
      >
        <div className="flex min-h-[88svh] flex-col justify-end px-5 pb-12 pt-32 md:px-8 lg:min-h-full lg:px-12 lg:pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/70">
            Centre de formation · Porto-Novo
          </p>
          <h1 className="mt-6 max-w-[12ch] font-serif text-[clamp(2.8rem,7vw,6.15rem)] leading-[0.9] tracking-[-0.035em]">
            Quand l’avenir
            <span className="block">vous ouvre</span>
            <span className="block italic">ses portes.</span>
          </h1>
          <span className="mt-6 block h-[3px] w-16 bg-orange" />
          <p className="mt-6 max-w-md text-base leading-relaxed text-cream/80 md:text-lg">
            Photographie, cadrage et montage vidéo, graphisme. Kovart Digital School
            forme aux métiers de l’image et du numérique, à Houinvié.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange px-6 py-3.5 text-sm font-semibold text-white"
            >
              Écrire sur WhatsApp
            </a>
            <a
              href={`tel:${site.phoneTel}`}
              className="border border-white/30 px-6 py-3.5 text-sm font-semibold"
            >
              {site.phoneDisplay}
            </a>
          </div>
          <p className="mt-10 text-xs font-medium uppercase tracking-[0.18em] text-cream/55">
            Inscriptions ouvertes · Formations certifiées
          </p>
        </div>
        <div className="relative h-[58vh] lg:h-auto">
          <Image
            src="/images/salle.jpg"
            alt="Salle de cours Kovart Digital School au quartier Houinvié, à Porto-Novo."
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/20 to-transparent p-5 lg:bg-gradient-to-t lg:from-black/70 lg:via-black/10">
            <p className="max-w-xs font-serif text-2xl leading-tight text-white">
              En face de l’EPP Houinvié-Djassin.
            </p>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-ink/10 bg-cream py-4" aria-hidden="true">
        <div className="ticker">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {ticker.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center px-5 font-serif text-2xl text-navy">
                  {item}
                  <span className="ml-5 text-orange">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="ecole" className="px-5 py-20 md:px-8 lg:py-28">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              01 — L’école
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-navy md:text-6xl">
              Un métier, appris en salle.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              Kovart Digital School est un centre de formation professionnelle
              installé à Porto-Novo, au quartier Houinvié. On y apprend l’image et
              le numérique en pratiquant : devant l’appareil, au montage, dans le
              graphisme et sur les outils du web.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              La maison, un R+1 gris et blanc, fait face à l’EPP Houinvié-Djassin.
            </p>
            <dl className="mt-10 space-y-6 border-t border-ink/10 pt-8">
              {[
                ["Pratique", "Les séances se tiennent en salle, outils du métier en main."],
                ["Certifié", "Des formations certifiées, pour un savoir-faire que l’on peut montrer."],
                ["Proche", "Une école de quartier, à taille humaine, à Porto-Novo."],
              ].map(([title, text]) => (
                <div key={title}>
                  <dt className="font-serif text-2xl text-navy">{title}</dt>
                  <dd className="mt-1 max-w-md text-ink/75">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src="/images/formateur.jpg"
                alt="Formateur de Kovart Digital School pendant un cours."
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[center_18%]"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-sm text-ink/60">
              <span>Le cours, à Houinvié.</span>
              <span>KDS</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="filieres" className="border-t border-ink/10 px-5 py-20 md:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              02 — Les filières
            </p>
            <h2 className="mt-4 max-w-[14ch] font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-navy md:text-6xl">
              Sept portes d’entrée.
            </h2>
          </div>
          <p className="max-w-sm text-ink/75">
            Photographie, vidéo, graphisme, contenu, community management, web et
            drone. Choisissez le métier, on vous dit comment commencer.
          </p>
        </div>
        <ol className="mt-12 border-b border-ink/10">
          {filieres.map((item) => (
            <li
              key={item.num}
              className="group grid gap-3 border-t border-ink/10 py-7 md:grid-cols-12 md:items-center md:gap-6"
            >
              <span className="font-serif text-2xl text-navy md:col-span-1">{item.num}</span>
              <h3 className="font-serif text-3xl tracking-[-0.03em] text-navy transition-transform duration-300 group-hover:translate-x-1 md:col-span-4 md:text-4xl">
                {item.title}
              </h3>
              <p className="text-ink/75 md:col-span-4">{item.text}</p>
              <a
                href={whatsappFor(item.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 md:col-span-3 md:text-right"
              >
                Se renseigner
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section id="galerie" className="bg-cream px-5 py-20 md:px-8 lg:py-28">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              03 — En images
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] text-navy md:text-6xl">
              La maison, les cours, les promotions.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ink/65">Cliquez une photo pour l’ouvrir.</p>
        </div>
        <Gallery />
      </section>

      <section id="contact" className="bg-navy px-5 py-20 text-cream md:px-8 lg:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">
          04 — Contact
        </p>
        <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="max-w-[12ch] font-serif text-5xl leading-[0.95] tracking-[-0.03em] md:text-7xl">
              Venez, ou écrivez-nous.
            </h2>
            <a
              href={`tel:${site.phoneTel}`}
              className="mt-8 block font-serif text-5xl tracking-tight text-white md:text-7xl"
            >
              {site.phoneDisplay}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange px-6 py-3.5 text-sm font-semibold text-white"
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
          <address className="border border-white/15 p-6 not-italic lg:col-span-5 lg:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/50">
              Adresse
            </p>
            <p className="mt-4 font-serif text-3xl leading-snug">
              {site.address[0]}
            </p>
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

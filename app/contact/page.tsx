import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/lib/content";
import { ContactForms } from "@/components/contact-forms";
import { DEFAULT_OG_IMAGES, PAGE_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact, Devis & Préinscription",
  description:
    "Contactez Kovart Digital (KDS) à Porto-Novo (Houinvié) : demande de devis audiovisuel, préinscription KDS School ou partenariat. Réponse sous 24h.",
  keywords: [...PAGE_KEYWORDS.contact],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact, Devis & Préinscription | Kovart Digital (KDS)",
    description:
      "Contactez Kovart Digital (KDS) à Porto-Novo (Houinvié) : demande de devis audiovisuel, préinscription KDS School ou partenariat. Réponse sous 24h.",
    url: `${SITE_URL}/contact`,
    type: "website",
    locale: "fr_FR",
    siteName: "Kovart Digital School",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact, Devis & Préinscription | Kovart Digital (KDS)",
    description:
      "Contactez Kovart Digital (KDS) à Porto-Novo (Houinvié) : demande de devis audiovisuel, préinscription KDS School ou partenariat. Réponse sous 24h.",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

export default function ContactPage() {
  return (
    <main id="contenu">
      <section className="bg-navy pt-28 pb-14 text-cream lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
            Contact · Devis · Préinscription
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl">
            Parlons de votre projet ou de votre formation.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-cream/80 md:text-lg">
            Que vous souhaitiez confier une production à <strong>KDS Studios</strong>, votre
            visibilité à <strong>KDS Medias</strong> ou rejoindre{" "}
            <strong>Kovart Digital School</strong>, notre équipe vous répond rapidement.
          </p>
        </div>
      </section>

      <section className="bg-paper px-4 py-14 sm:px-6 md:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="border border-ink/10 bg-white p-8">Chargement du formulaire...</div>}>
              <ContactForms />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-ink/10 bg-navy p-7 text-cream">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                Ligne directe, E-mail & WhatsApp
              </p>
              <a
                href={`tel:${site.phoneTel}`}
                className="mt-3 block font-serif text-4xl text-white hover:text-orange"
              >
                {site.phoneDisplay}
              </a>
              <a
                href={site.mailto}
                className="mt-2 block break-all text-sm font-medium text-cream/90 underline decoration-orange/70 underline-offset-4 hover:text-orange"
              >
                {site.email}
              </a>
              <p className="mt-3 text-sm text-cream/75">
                Joignable par appel direct ou messagerie WhatsApp pour toute demande urgente.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-orange px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  Ouvrir WhatsApp
                </a>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-cream"
                >
                  Appeler
                </a>
                <a
                  href={site.mailto}
                  className="border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-cream hover:border-orange hover:text-orange"
                >
                  E-mail
                </a>
              </div>
            </div>

            <address className="border border-ink/10 bg-white p-7 not-italic">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                Adresse à Porto-Novo
              </p>
              <p className="mt-3 font-serif text-2xl text-navy">{site.address[0]}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {site.address[1]}
                <br />
                {site.address[2]}
              </p>
              <a
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-navy underline decoration-orange decoration-2 underline-offset-4"
              >
                Voir l’itinéraire Google Maps →
              </a>
            </address>
          </aside>
        </div>
      </section>
    </main>
  );
}

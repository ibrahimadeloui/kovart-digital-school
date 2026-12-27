import Link from "next/link";
import { filieres, navLinks, poles, site } from "@/lib/content";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="bg-ink pb-28 text-cream xl:pb-0">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-6 md:px-8 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo className="h-12 w-auto sm:h-14" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
            Fondée en {site.founded} à Porto-Novo par <strong>Koudousse Moustapha</strong>,{" "}
            <strong>Kovart Digital Studios (KDS)</strong> réunit production audiovisuelle,
            formation professionnelle (<strong>Kovart Digital School</strong>) et communication
            digitale (<strong>KDS Medias</strong>).
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {poles.map((pole) => (
              <Link
                key={pole.slug}
                href={pole.href}
                className="border border-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream/85 transition-colors hover:border-orange hover:text-orange"
              >
                {pole.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Navigation</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-cream/80 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Filières KDS School</p>
          <ul className="mt-4 space-y-2 text-sm">
            {filieres.map((item) => (
              <li key={item.num}>
                <Link href="/kds-school" className="text-cream/80 transition-colors hover:text-white">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Contact & Siège</p>
          <a href={`tel:${site.phoneTel}`} className="mt-4 block font-serif text-3xl text-white hover:text-orange">
            {site.phoneDisplay}
          </a>
          <a
            href={site.mailto}
            className="mt-2 block break-all text-sm font-medium text-cream/85 transition-colors hover:text-orange"
          >
            {site.email}
          </a>
          <p className="mt-4 text-sm leading-relaxed text-cream/75">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              WhatsApp
            </a>
            <a
              href={site.mailto}
              className="border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-cream hover:border-orange hover:text-orange"
            >
              E-mail
            </a>
            <Link
              href="/contact"
              className="border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-cream hover:border-white"
            >
              Devis en ligne
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-5 text-xs text-cream/50 sm:px-6 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Kovart Digital Studios & Kovart Digital School (KDS)</p>
          <p>Porto-Novo, Quartier Houinvié — Bénin</p>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 xl:hidden">
      <a href={`tel:${site.phoneTel}`} className="bg-navy py-3.5 text-center text-xs font-semibold uppercase tracking-[0.12em] text-cream">
        Appeler
      </a>
      <Link href="/contact" className="bg-ink py-3.5 text-center text-xs font-semibold uppercase tracking-[0.12em] text-cream">
        Devis
      </Link>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-orange py-3.5 text-center text-xs font-semibold uppercase tracking-[0.12em] text-white"
      >
        WhatsApp
      </a>
    </div>
  );
}

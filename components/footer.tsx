import Image from "next/image";
import { filieres, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-ink pb-24 text-cream md:pb-0">
      <div className="grid gap-12 px-5 py-16 md:px-8 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <div className="relative h-28 w-64 overflow-hidden bg-white">
            <Image
              src="/images/logo.jpg"
              alt="Logo Kovart Digital School"
              fill
              sizes="256px"
              className="object-cover scale-[1.7]"
            />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70">
            Centre de formation professionnelle en photographie, cadrage et montage
            vidéo, graphisme et métiers du numérique.
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/50">
            Filières
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {filieres.map((item) => (
              <li key={item.num}>
                <a href="#filieres" className="hover:text-white">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/50">
            Contact
          </p>
          <a href={`tel:${site.phoneTel}`} className="mt-4 block font-serif text-3xl">
            {site.phoneDisplay}
          </a>
          <p className="mt-4 text-sm leading-relaxed text-cream/75">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-t border-white/10 px-5 py-5 text-xs text-cream/50 md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Kovart Digital School</p>
        <p>Porto-Novo, Bénin</p>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 md:hidden">
      <a
        href={`tel:${site.phoneTel}`}
        className="bg-navy py-4 text-center text-sm font-semibold text-cream"
      >
        Appeler
      </a>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-orange py-4 text-center text-sm font-semibold text-white"
      >
        WhatsApp
      </a>
    </div>
  );
}

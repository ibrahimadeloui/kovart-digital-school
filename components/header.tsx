"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/content";
import { Logo } from "@/components/logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? window.scrollY / height : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur-md">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-3.5 py-2.5 sm:px-5 md:px-8">
        <Link
          href="/"
          aria-label="Kovart Digital School & Studios, accueil"
          onClick={() => setOpen(false)}
          className="shrink-0"
        >
          <Logo priority className="h-9 w-auto sm:h-11" />
        </Link>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Navigation principale">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            const isHighlighted =
              link.href === "/kds-studios" || link.href === "/realisations";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-1.5 py-1 text-[13px] font-medium tracking-wide transition-colors ${
                  active ? "text-orange" : "text-cream hover:text-orange"
                }`}
              >
                {isHighlighted ? (
                  <span
                    className="rec-dot inline-block h-1.5 w-1.5 rounded-full bg-orange"
                    aria-hidden="true"
                  />
                ) : null}
                {link.label}
                {active ? (
                  <span
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-orange"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
          <Link
            href="/realisations#devis-express"
            className="shine rounded-full bg-orange px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-md transition-transform hover:-translate-y-0.5"
          >
            Devis gratuit
          </Link>
        </nav>

        {/* Mobile Header Actions matching design mockup */}
        <div className="flex items-center gap-2.5 xl:hidden">
          <Link
            href="/realisations#devis-express"
            className="shine rounded-full bg-orange px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white shadow-md"
          >
            Devis gratuit
          </Link>
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-cream"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className="rec-dot absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange"
              aria-hidden="true"
            />
            {open ? (
              <span className="text-lg leading-none">âœ•</span>
            ) : (
              <span className="flex flex-col gap-1.5" aria-hidden="true">
                <span className="block h-0.5 w-5 rounded-full bg-cream" />
                <span className="block h-0.5 w-4 rounded-full bg-cream" />
                <span className="block h-0.5 w-5 rounded-full bg-cream" />
              </span>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          className="menu-panel flex max-h-[calc(100svh-3.8rem)] min-h-[calc(100svh-3.8rem)] flex-col justify-between overflow-y-auto bg-paper px-5 pb-28 pt-5 xl:hidden"
          aria-label="Menu mobile"
        >
          <ul>
            {navLinks.map((link, index) => {
              const active = pathname === link.href;
              return (
                <li
                  key={link.href}
                  className="border-b border-ink/10"
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <Link
                    href={link.href}
                    className={`menu-link flex items-center justify-between py-3.5 font-serif text-2xl sm:text-3xl ${
                      active ? "text-orange" : "text-navy"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    <span>{link.label}</span>
                    <span className="text-base font-sans text-ink/40">â†’</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href="/realisations#devis-express"
              className="rounded-xl bg-navy px-5 py-4 text-center text-sm font-semibold text-cream"
              onClick={() => setOpen(false)}
            >
              Demander un devis gratuit
            </Link>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-orange px-5 py-4 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Ã‰crire sur WhatsApp
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

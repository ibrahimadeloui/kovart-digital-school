"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { Logo } from "@/components/logo";

const links = [
  { href: "#ecole", label: "L’école" },
  { href: "#filieres", label: "Filières" },
  { href: "#galerie", label: "Galerie" },
  { href: "#inscription", label: "Inscription" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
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
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur-md">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-5 md:px-8">
        <a href="#accueil" aria-label="Kovart Digital School, accueil" onClick={() => setOpen(false)}>
          <Logo priority className="h-9 w-auto sm:h-12" />
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-cream transition-colors hover:text-orange"
            >
              {link.label}
            </a>
          ))}
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="shine bg-orange px-4 py-2.5 text-sm font-semibold text-white"
          >
            S’inscrire
          </a>
        </nav>

        <button
          type="button"
          className="text-sm font-semibold uppercase tracking-[0.16em] text-cream lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Fermer" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          className="menu-panel flex min-h-[calc(100svh-4.25rem)] flex-col justify-between bg-paper px-6 pb-28 pt-6 lg:hidden"
          aria-label="Menu"
        >
          <ul>
            {links.map((link, index) => (
              <li key={link.href} className="border-b border-ink/10" style={{ animationDelay: `${index * 60}ms` }}>
                <a
                  href={link.href}
                  className="menu-link block py-4 font-serif text-4xl text-navy"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange px-5 py-4 text-center text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            S’inscrire sur WhatsApp
          </a>
        </nav>
      ) : null}
    </header>
  );
}

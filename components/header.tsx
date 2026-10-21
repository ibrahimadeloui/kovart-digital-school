"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { Mark } from "@/components/mark";

const links = [
  { href: "#filieres", label: "Filières" },
  { href: "#ecole", label: "L’école" },
  { href: "#galerie", label: "Galerie" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy">
      <div className="flex items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href="#accueil" aria-label="Kovart Digital School, accueil" onClick={() => setOpen(false)}>
          <Mark light />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium tracking-wide text-cream">
              {link.label}
            </a>
          ))}
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange px-4 py-2.5 text-sm font-semibold text-white"
          >
            S’inscrire
          </a>
        </nav>

        <button
          type="button"
          className="text-sm font-semibold uppercase tracking-[0.16em] text-cream md:hidden"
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
          className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-between bg-paper px-6 pb-28 pt-8 md:hidden"
          aria-label="Menu"
        >
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.href} className="border-b border-ink/10">
                <a
                  href={link.href}
                  className="block py-4 font-serif text-4xl text-navy"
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

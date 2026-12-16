"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { whatsappFor } from "@/lib/content";

const INITIAL_DELAY_MS = 2_000; // 2 secondes après l'ouverture du site
const REPEAT_INTERVAL_MS = 3 * 60 * 1_000; // Réapparaît toutes les 3 minutes (180 000 ms)

export function WomenScholarshipPopup() {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearScheduledTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const scheduleNextPopup = (delayMs: number) => {
    clearScheduledTimer();
    timerRef.current = window.setTimeout(() => {
      setOpen(true);
    }, delayMs);
  };

  useEffect(() => {
    // Ouverture initiale 2 secondes après l'arrivée sur le site
    scheduleNextPopup(INITIAL_DELAY_MS);
    return () => clearScheduledTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = () => {
    setOpen(false);
    // Réapparition automatique 3 minutes plus tard
    scheduleNextPopup(REPEAT_INTERVAL_MS);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="lightbox fixed inset-0 z-[100] flex items-center justify-center bg-navy/80 p-3.5 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="women-popup-title"
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="lightbox-photo relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-orange/40 bg-white text-ink shadow-[0_32px_90px_rgba(5,12,28,0.65)]"
      >
        {/* Bouton Fermer */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fermer la fenêtre"
          className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-navy/90 text-sm font-bold text-white shadow transition-colors hover:bg-orange"
        >
          ✕
        </button>

        <div className="grid items-center sm:grid-cols-12">
          {/* Image illustrative affichée en entier */}
          <div className="bg-navy p-4 sm:col-span-5 sm:h-full sm:p-5">
            <div className="flex h-full flex-col justify-between">
              <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-orange px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white">
                ★ 10 Bourses / An
              </span>
              <div className="overflow-hidden rounded-2xl bg-[#071126]">
                <img
                  src="/images/studios/octobre-rose-etudiante.jpg"
                  alt="Programme de bourses Women Empowerment à Kovart Digital School"
                  className="mx-auto block h-auto max-h-[220px] w-full rounded-2xl object-contain sm:max-h-[320px]"
                />
              </div>
              <p className="mt-3 text-center text-[11px] font-medium text-cream/80">
                Kovart Digital School · Porto-Novo
              </p>
            </div>
          </div>

          {/* Contenu & Conversion */}
          <div className="p-5 sm:col-span-7 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange">
              Programme Social · KDS School
            </p>
            <h2
              id="women-popup-title"
              className="mt-2 font-serif text-2xl leading-tight text-navy sm:text-3xl"
            >
              Bourses « Women Empowerment »
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">
              Initié par <strong>Koudousse Moustapha</strong> pour renforcer la place des femmes
              dans l’audiovisuel, ce programme offre chaque année{" "}
              <strong className="text-navy">10 bourses de formation 100 % gratuites</strong> aux
              jeunes femmes dans l’une de ces 3 filières :
            </p>

            <ul className="mt-4 space-y-2 text-xs font-semibold text-navy sm:text-sm">
              <li className="flex items-center gap-2 rounded-xl bg-cream/70 px-3 py-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-orange" />
                <span>Photographie professionnelle</span>
              </li>
              <li className="flex items-center gap-2 rounded-xl bg-cream/70 px-3 py-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-orange" />
                <span>Vidéographie (cadrage & montage)</span>
              </li>
              <li className="flex items-center gap-2 rounded-xl bg-cream/70 px-3 py-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-orange" />
                <span>Graphisme design</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href="/contact?pole=school&offre=Programme%20Bourses%20Women%20Empowerment"
                onClick={handleClose}
                className="shine w-full rounded-xl bg-orange px-5 py-3.5 text-center text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition-transform hover:-translate-y-0.5"
              >
                Candidater à la bourse →
              </Link>
              <a
                href={whatsappFor("Programme Bourses Women Empowerment")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClose}
                className="w-full rounded-xl border border-navy/20 bg-paper px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.13em] text-navy transition-colors hover:border-orange hover:text-orange"
              >
                Poser une question sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

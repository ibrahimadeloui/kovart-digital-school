"use client";

import { useEffect, useState } from "react";
import { photos } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const active = index !== null ? photos[index] : null;

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowRight") {
        setIndex((current) => (current === null ? current : (current + 1) % photos.length));
      }
      if (event.key === "ArrowLeft") {
        setIndex((current) =>
          current === null ? current : (current - 1 + photos.length) % photos.length,
        );
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [index]);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        {photos.map((photo, photoIndex) => (
          <Reveal
            key={photo.src}
            delay={(photoIndex % 2) * 90}
            className={photoIndex % 5 === 0 ? "sm:col-span-2" : ""}
          >
            <button
              type="button"
              onClick={() => setIndex(photoIndex)}
              className="shot group block w-full overflow-hidden rounded-2xl border border-ink/10 bg-white p-3 text-left shadow-sm"
            >
              <img src={photo.src} alt={photo.alt} className="shot-photo rounded-xl" />
              <span className="flex items-center justify-between gap-3 px-2 pt-3 pb-1 text-sm text-navy">
                <span className="font-medium">{photo.caption}</span>
                <span className="text-xs uppercase tracking-[0.16em] text-ink/45 transition-transform group-hover:translate-x-1">
                  Voir
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active ? (
        <div
          className="lightbox fixed inset-0 z-[80] flex flex-col items-center justify-center bg-navy/95 p-3 text-cream sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setIndex(null)}
        >
          <div className="mb-3 flex w-full max-w-6xl items-center justify-between text-sm">
            <p>
              {String((index ?? 0) + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </p>
            <button type="button" className="border border-white/30 px-3 py-1.5" onClick={() => setIndex(null)}>
              Fermer
            </button>
          </div>
          <img
            src={active.src}
            alt={active.alt}
            className="lightbox-photo max-h-[78vh] max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <div
            className="mt-4 flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="font-serif text-2xl">{active.caption}</p>
            <div className="flex gap-2">
              <button
                type="button"
                className="border border-white/30 px-4 py-2"
                onClick={() =>
                  setIndex((current) =>
                    current === null ? current : (current - 1 + photos.length) % photos.length,
                  )
                }
              >
                Précédent
              </button>
              <button
                type="button"
                className="border border-white/30 px-4 py-2"
                onClick={() =>
                  setIndex((current) => (current === null ? current : (current + 1) % photos.length))
                }
              >
                Suivant
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

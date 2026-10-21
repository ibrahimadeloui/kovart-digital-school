"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { photos, type Photo } from "@/lib/content";

function Frame({
  photo,
  index,
  className,
  onOpen,
}: {
  photo: Photo;
  index: number;
  className: string;
  onOpen: (index: number) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={`group relative block overflow-hidden text-left ${className} ${
        photo.contain ? "bg-white" : "bg-navy"
      }`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className={`transition duration-700 group-hover:scale-[1.03] ${
          photo.contain ? "object-contain p-4" : `object-cover ${photo.position ?? "object-center"}`
        }`}
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent px-4 pb-4 pt-16 text-sm font-medium text-white">
        {photo.caption}
      </span>
    </button>
  );
}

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
      <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
        <Frame
          photo={photos[0]}
          index={0}
          onOpen={setIndex}
          className="col-span-2 min-h-[420px] md:col-span-7 md:row-span-2 md:min-h-[640px]"
        />
        <Frame
          photo={photos[1]}
          index={1}
          onOpen={setIndex}
          className="col-span-1 min-h-[220px] md:col-span-5 md:min-h-[312px]"
        />
        <Frame
          photo={photos[2]}
          index={2}
          onOpen={setIndex}
          className="col-span-1 min-h-[220px] md:col-span-5 md:min-h-[312px]"
        />
        <Frame
          photo={photos[3]}
          index={3}
          onOpen={setIndex}
          className="col-span-2 min-h-[280px] md:col-span-6 md:min-h-[420px]"
        />
        <Frame
          photo={photos[4]}
          index={4}
          onOpen={setIndex}
          className="col-span-2 min-h-[280px] md:col-span-6 md:min-h-[420px]"
        />
        <Frame
          photo={photos[5]}
          index={5}
          onOpen={setIndex}
          className="col-span-1 min-h-[240px] md:col-span-4 md:min-h-[360px]"
        />
        <Frame
          photo={photos[6]}
          index={6}
          onOpen={setIndex}
          className="col-span-1 min-h-[240px] md:col-span-8 md:min-h-[360px]"
        />
        <Frame
          photo={photos[7]}
          index={7}
          onOpen={setIndex}
          className="col-span-2 min-h-[320px] md:col-span-7 md:min-h-[460px]"
        />
        <Frame
          photo={photos[8]}
          index={8}
          onOpen={setIndex}
          className="col-span-2 min-h-[240px] md:col-span-5 md:min-h-[460px]"
        />
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-navy/95 p-4 text-cream"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setIndex(null)}
        >
          <div className="mb-4 flex w-full max-w-5xl items-center justify-between text-sm">
            <p>
              {String(index! + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              className="border border-white/30 px-3 py-1.5"
              onClick={() => setIndex(null)}
            >
              Fermer
            </button>
          </div>
          <img
            src={active.src}
            alt={active.alt}
            className="max-h-[72vh] max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <div
            className="mt-4 flex w-full max-w-5xl items-center justify-between gap-4"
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
                  setIndex((current) =>
                    current === null ? current : (current + 1) % photos.length,
                  )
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

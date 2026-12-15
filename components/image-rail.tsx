"use client";

import { photos } from "@/lib/content";

export function ImageRail() {
  const loop = [...photos, ...photos];

  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div className="rail">
        {loop.map((photo, index) => (
          <figure
            key={`${photo.src}-${index}`}
            className="rail-card overflow-hidden rounded-2xl border border-ink/10 p-2.5"
          >
            <img src={photo.src} alt="" className="rail-photo rounded-xl" />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

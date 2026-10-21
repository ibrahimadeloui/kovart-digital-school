"use client";

import { photos } from "@/lib/content";

export function ImageRail() {
  const loop = [...photos, ...photos];

  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div className="rail">
        {loop.map((photo, index) => (
          <figure key={`${photo.src}-${index}`} className="rail-card">
            <img src={photo.src} alt="" className="rail-photo" />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

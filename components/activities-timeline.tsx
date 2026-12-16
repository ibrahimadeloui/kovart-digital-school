"use client";

import { useMemo, useState } from "react";
import { kdsActivities } from "@/lib/content";
import { UncroppedStageImage } from "@/components/full-image";
import { Reveal } from "@/components/reveal";

export function ActivitiesTimeline() {
  const [selectedYear, setSelectedYear] = useState<"all" | 2025 | 2024>("all");

  const items = useMemo(() => {
    if (selectedYear === "all") return kdsActivities;
    return kdsActivities.filter((a) => a.year === selectedYear);
  }, [selectedYear]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-6">
        <p className="text-sm text-ink/70">
          <strong>{items.length}</strong> activités documentées et illustrées
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            { value: "all" as const, label: "Toutes (20)" },
            { value: 2025 as const, label: "Année 2025 (12)" },
            { value: 2024 as const, label: "Année 2024 (8)" },
          ].map((btn) => {
            const active = selectedYear === btn.value;
            return (
              <button
                key={String(btn.value)}
                type="button"
                onClick={() => setSelectedYear(btn.value)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "bg-navy text-cream shadow-sm"
                    : "border border-ink/15 bg-white text-navy hover:border-orange"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
        {items.map((act, idx) => (
          <Reveal key={`${act.year}-${act.num}`} delay={(idx % 2) * 70}>
            <article className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_12px_35px_rgba(14,33,71,0.06)]">
              <div className="p-3 pb-0">
                <UncroppedStageImage
                  src={act.image}
                  alt={act.title}
                  className="w-full rounded-xl"
                  imgClassName="rounded-xl transition-transform duration-700 hover:scale-103"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                      {act.tag}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                      {act.date}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl leading-snug text-navy sm:text-2xl">
                    {act.title}
                  </h3>
                  {act.subtitle ? (
                    <p className="mt-1.5 text-sm font-medium text-ink/75">{act.subtitle}</p>
                  ) : null}
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-ink/10 pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold uppercase tracking-[0.12em] text-ink/50">
                      Public concerné
                    </dt>
                    <dd className="mt-0.5 font-medium text-navy">{act.audience}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold uppercase tracking-[0.12em] text-ink/50">
                      Responsable / Encadreur
                    </dt>
                    <dd className="mt-0.5 font-medium text-navy">{act.lead}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { kdsActivities } from "@/lib/content";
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
          <strong>{items.length}</strong> activités documentées
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            { value: "all" as const, label: "Toutes (2024 – 2025)" },
            { value: 2025 as const, label: "Année 2025 (12)" },
            { value: 2024 as const, label: "Année 2024 (8)" },
          ].map((btn) => {
            const active = selectedYear === btn.value;
            return (
              <button
                key={String(btn.value)}
                type="button"
                onClick={() => setSelectedYear(btn.value)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "bg-navy text-cream"
                    : "border border-ink/15 bg-white text-navy hover:border-orange"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {items.map((act, idx) => (
          <Reveal key={`${act.year}-${act.num}`} delay={(idx % 2) * 70}>
            <article className="flex h-full flex-col justify-between overflow-hidden border border-ink/10 bg-white shadow-sm">
              {act.image ? (
                <div className="aspect-[16/10] w-full overflow-hidden bg-navy">
                  <img
                    src={act.image}
                    alt={act.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ) : null}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="bg-cream px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-navy">
                      {act.tag}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                      {act.date}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl leading-snug text-navy">
                    {act.title}
                  </h3>
                  {act.subtitle ? (
                    <p className="mt-1.5 text-sm font-medium text-ink/75">{act.subtitle}</p>
                  ) : null}
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-ink/10 pt-4 text-xs">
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

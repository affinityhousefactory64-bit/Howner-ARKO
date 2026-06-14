"use client";

import Image from "next/image";
import { SPECS } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const KEY_FIGURES = [
  { v: "40 m²", k: "habitable" },
  { v: "4 × 10 m", k: "un bloc" },
  { v: "6–8 sem", k: "délai" },
  { v: "Technopieux", k: "fondations" },
] as const;

export function Specs() {
  return (
    <section id="specs" className="bg-canvas py-24 md:py-36">
      <div className="container-page">
        <Reveal>
          <div className="rule flex items-baseline justify-between pt-5">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              006 — Caractéristiques
            </span>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              T2 · prête à vivre
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="editorial mt-12 max-w-4xl text-balance text-[2.4rem] leading-[1.02] text-ink md:mt-16 md:text-[5rem]">
            Pensé au millimètre.
          </h2>
        </Reveal>

        {/* Chiffres-clés — composition typographique */}
        <Stagger className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-24 md:grid-cols-4">
          {KEY_FIGURES.map((f) => (
            <StaggerItem key={f.k}>
              <div className="border-t border-line pt-4">
                <p className="editorial text-[2.2rem] leading-none text-ink md:text-[3.2rem]">
                  {f.v}
                </p>
                <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                  {f.k}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Plan + table détaillée */}
        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-[1fr_1fr] md:gap-16">
          <Reveal>
            <figure>
              <div className="relative aspect-square w-full overflow-hidden border border-line bg-surface">
                <Image
                  src="/assets/arko/plans/plan.jpg"
                  alt="Plan de l'ARKO — T2 : chambre, salle de bain, séjour-cuisine"
                  fill
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  className="object-contain p-6"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                Plan T2 — chambre · bain · séjour-cuisine · terrasse
              </figcaption>
            </figure>
          </Reveal>

          <Stagger className="font-mono text-sm">
            {SPECS.map((s) => (
              <StaggerItem key={s.k}>
                <div className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
                  <span className="text-muted">{s.k}</span>
                  <span className="text-right text-ink">{s.v}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

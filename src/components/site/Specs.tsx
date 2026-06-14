"use client";

import Image from "next/image";
import { SPECS, INCLUDED, ON_YOU } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function Specs() {
  return (
    <section id="specs" className="bg-canvas py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">Caractéristiques</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-3xl text-balance kinetic [font-size:var(--text-h1)]">
            Tout est pensé. Rien n'est en trop.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Plan */}
          <Reveal>
            <figure>
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-line bg-surface">
                <Image
                  src="/assets/arko/plans/plan.jpg"
                  alt="Plan de l'ARKO — T2 : chambre, salle de bain, séjour-cuisine"
                  fill
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  className="object-contain p-4"
                />
              </div>
              <figcaption className="mt-3 font-mono text-xs text-muted">
                Plan T2 — chambre · salle de bain · séjour-cuisine · terrasse
              </figcaption>
            </figure>
          </Reveal>

          {/* Table mono */}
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

        {/* Inclus / À votre charge */}
        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          <div className="bg-surface p-8 md:p-10">
            <p className="eyebrow text-accent">Inclus</p>
            <ul className="mt-5 space-y-3">
              {INCLUDED.map((i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed">
                  <Check />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface p-8 md:p-10">
            <p className="eyebrow">À votre charge</p>
            <ul className="mt-5 space-y-3">
              {ON_YOU.map((i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <Dot />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="mt-0.5 shrink-0 text-accent"
      aria-hidden
    >
      <path
        d="M3 8.5l3.2 3.2L13 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Dot() {
  return (
    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full border border-muted/50" />
  );
}

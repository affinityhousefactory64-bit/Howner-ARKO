"use client";

import { Reveal } from "@/components/ui/Reveal";

export function Manifesto() {
  return (
    <section className="bg-canvas py-28 md:py-44">
      <div className="container-page">
        <Reveal>
          <div className="rule flex items-baseline justify-between pt-5">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              002 — Manifeste
            </span>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              HOWNER · ARKO
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="editorial mt-14 max-w-5xl text-balance text-[2rem] leading-[1.25] text-ink md:mt-20 md:text-[3.4rem] md:leading-[1.22]">
            On a retiré les mètres carrés superflus.{" "}
            <span className="text-muted">
              Pas la lumière, pas la hauteur, pas le soin.
            </span>{" "}
            Arko est pensée par notre architecte intégrée comme une maison
            entière —{" "}
            <span className="editorial-italic text-accent">
              simplement plus juste.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

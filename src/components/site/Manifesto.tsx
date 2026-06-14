"use client";

import { Reveal } from "@/components/ui/Reveal";

export function Manifesto() {
  return (
    <section className="bg-canvas py-24 md:py-36">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">Le manifeste</p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-8 max-w-4xl text-balance text-[1.7rem] font-medium leading-[1.3] tracking-tight md:text-[2.4rem] md:leading-[1.28]">
            On a retiré les mètres carrés superflus.{" "}
            <span className="text-muted">
              Pas la lumière, pas la hauteur, pas le soin.
            </span>{" "}
            Arko est pensée par notre architecte intégrée comme une maison
            entière — <span className="text-accent">simplement plus juste.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

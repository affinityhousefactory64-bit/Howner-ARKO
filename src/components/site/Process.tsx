"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { PROCESS, PROCESS_CONCLUSION, LAND_PREP } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";

/* SCÈNE — LE PARCOURS.
   Frise des 5 temps avec une ligne de progression scroll-linked (le trait
   se remplit, chaque point s'allume à son tour) + rappel de l'échéancier
   10/30/40/20. Aucune imagerie de transport/levage. */
const SCHEDULE = [
  { pct: 10, label: "À la réservation" },
  { pct: 30, label: "Lancement atelier" },
  { pct: 40, label: "À la pose" },
  { pct: 20, label: "À la livraison" },
] as const;

export function Process() {
  const reduce = useReducedMotion();
  const friseRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: friseRef,
    offset: ["start 75%", "end 65%"],
  });
  const fillScaleX = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);
  const n = PROCESS.length;

  return (
    <section id="process" className="bg-canvas py-24 md:py-36">
      <div className="container-page">
        <Reveal>
          <SectionTag n="005" label="Le parcours" meta="En une pose" />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="editorial mt-12 max-w-4xl text-balance text-[2.4rem] leading-[1.02] text-ink md:mt-16 md:text-[4.4rem]">
            De l’atelier à votre terrain, en une pose.
          </h2>
        </Reveal>

        {/* Frise + ligne de progression */}
        <div ref={friseRef} className="mt-16 md:mt-24">
          {/* Timeline (desktop) : trait + points qui s'allument */}
          <div className="relative mb-10 hidden h-px w-full bg-line lg:block">
            <motion.div
              style={{ scaleX: fillScaleX, transformOrigin: "left" }}
              className="absolute inset-0 h-px bg-accent"
            />
            {PROCESS.map((p, i) => (
              <PaceDot
                key={p.step}
                left={(i / (n - 1)) * 100}
                threshold={i / (n - 1)}
                progress={scrollYProgress}
              />
            ))}
          </div>

          <Stagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((p) => (
              <StaggerItem key={p.step}>
                <div className="flex h-full flex-col border-t border-line pt-5 lg:border-t-0 lg:pt-0">
                  <span className="editorial text-[2.5rem] leading-none text-ink/20 md:text-[3rem]">
                    {p.step}
                  </span>
                  <h3 className="editorial mt-4 text-xl text-ink">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {p.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Échéancier 10 / 30 / 40 / 20 */}
        <div className="mt-20 border-t border-line pt-10 md:mt-28 md:pt-14">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="editorial text-2xl text-ink md:text-3xl">
                L’échéancier
              </h3>
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                Acompte {(5000).toLocaleString("fr-FR")} € imputé sur le 1er appel
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-8 flex h-2 w-full overflow-hidden rounded-full">
              {SCHEDULE.map((s, i) => (
                <span
                  key={s.label}
                  className="h-full"
                  style={{
                    width: `${s.pct}%`,
                    background: "var(--color-accent)",
                    opacity: 0.45 + i * 0.18,
                  }}
                />
              ))}
            </div>
          </Reveal>
          <Stagger className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
            {SCHEDULE.map((s) => (
              <StaggerItem key={s.label}>
                <div className="border-t border-line pt-3">
                  <p className="editorial text-2xl text-ink">{s.pct} %</p>
                  <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                    {s.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.05}>
            <p className="mt-6 font-mono text-[0.7rem] leading-relaxed text-muted">
              Détail des appels de fonds communiqué avant signature.
            </p>
          </Reveal>
        </div>

        {/* La seule image : la maison sur son terrain */}
        <div className="mt-20 grid items-center gap-10 md:mt-28 md:grid-cols-[1fr_1fr] md:gap-16">
          <Reveal>
            <figure className="group">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-surface">
                <Image
                  src="/assets/arko/exterior/arko-forest.jpg"
                  alt="L'ARKO installée sur son terrain, dans une clairière boisée"
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-canvas/85 [text-shadow:0_1px_12px_rgba(10,9,7,0.5)]">
                  Sur votre terrain
                </span>
              </div>
              <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                Pays Basque — la maison posée, terrasse installée
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="editorial text-balance text-2xl leading-snug text-ink md:text-4xl">
                {PROCESS_CONCLUSION}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md font-mono text-[0.7rem] leading-relaxed text-muted">
                La terrasse voyage à part et n’est posée qu’une fois la maison
                installée sur ses fondations.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Préparer votre terrain — relié à l'outil terrain */}
        <div className="mt-20 border-t border-line pt-10 md:mt-28 md:pt-14">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="editorial text-2xl text-ink md:text-3xl">
                Préparer votre terrain
              </h3>
              <a
                href="#terrain"
                className="group font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent"
              >
                Tester mon terrain{" "}
                <span className="inline-block transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              Quelques préparatifs côté parcelle, qu’on évalue avec vous — rien
              d’imprévu, rien de caché.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {LAND_PREP.map((it) => (
              <StaggerItem key={it.k}>
                <div className="flex h-full flex-col border-t border-line pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-medium text-ink">{it.k}</p>
                    <span className="shrink-0 font-mono text-[0.7rem] text-accent">
                      {it.v}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{it.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* Point de la timeline qui s'allume quand le scroll dépasse son seuil. */
function PaceDot({
  left,
  threshold,
  progress,
}: {
  left: number;
  threshold: number;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(
    progress,
    [Math.max(0, threshold - 0.04), threshold],
    [0, 1],
  );
  return (
    <div
      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${left}%` }}
    >
      <div className="relative h-3 w-3 rounded-full bg-line">
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 rounded-full bg-accent ring-4 ring-canvas"
        />
      </div>
    </div>
  );
}

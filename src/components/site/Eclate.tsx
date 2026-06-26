"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { useVisible } from "@/components/arko3d/useVisible";
import { Reveal } from "@/components/ui/Reveal";

/* SCÈNE 6 — L'ÉCLATÉ 3D.
   Section épinglée : le scroll pilote un facteur d'explosion (0→1→0, éclate
   puis se réassemble) lu par ArkoModel. Le canvas (three) n'est importé
   (ssr:false) et monté QU'À l'approche, et seulement sur desktop pointeur fin.
   Mobile / reduced-motion : axonométrie statique + légendes. « Schéma d’intention ». */
const EclateCanvas = dynamic(
  () => import("@/components/arko3d/EclateCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-canvas/40">
          Chargement du volume…
        </span>
      </div>
    ),
  },
);

const LAYERS = [
  { n: "01", t: "Toiture & acrotère" },
  { n: "02", t: "Façade & baie coulissante" },
  { n: "03", t: "Parois latérales & loggia" },
  { n: "04", t: "Mur arrière vitré" },
  { n: "05", t: "Plancher, dalle & terrasse" },
];

export function Eclate() {
  const reduce = useReducedMotion();
  const [pinnable, setPinnable] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia(
      "(min-width: 769px) and (pointer: fine)",
    ).matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPinnable(fine && !reduce);
  }, [reduce]);

  return (
    <section id="eclate" className="bg-ink text-canvas">
      {pinnable ? <EclatePinned /> : <EclateStatic />}
    </section>
  );
}

/* ---------- Desktop : éclaté piloté au scroll ---------- */
function EclatePinned() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { ref: nearRef, visible: near } = useVisible<HTMLDivElement>("150%");
  const [labels, setLabels] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  // 0 → 1 (éclate) → 0 (réassemble)
  const explode = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const on = p > 0.12 && p < 0.92;
    setLabels((prev) => (prev === on ? prev : on));
  });

  return (
    <div ref={sectionRef} className="relative h-[320vh]">
      <div ref={nearRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          {near ? (
            <EclateCanvas explode={explode} active={near} />
          ) : (
            <div className="h-full w-full" />
          )}
        </div>

        <Overlay labels={labels} />
      </div>
    </div>
  );
}

function Overlay({ labels }: { labels: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="container-page absolute inset-x-0 top-[10vh] flex items-baseline justify-between">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-canvas/70">
          <span className="text-canvas">006</span> — L’éclaté
        </span>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-canvas/70">
          Schéma d’intention
        </span>
      </div>

      <div className="container-page absolute inset-x-0 bottom-[8vh]">
        <h2 className="editorial max-w-2xl text-[2rem] leading-[1.04] text-canvas md:text-[3.2rem]">
          Pensée couche par couche.
        </h2>
        <ul
          className="mt-5 flex flex-wrap gap-x-6 gap-y-2 transition-opacity duration-500"
          style={{ opacity: labels ? 1 : 0.25 }}
        >
          {LAYERS.map((l) => (
            <li
              key={l.n}
              className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-canvas/75"
            >
              <span className="text-accent">{l.n}</span> {l.t}
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-canvas/50">
          Faites défiler — la maison se décompose, puis se reforme.
        </p>
      </div>
    </div>
  );
}

/* ---------- Mobile / reduced-motion : axonométrie statique + légendes ---------- */
function EclateStatic() {
  return (
    <div className="container-page py-24">
      <Reveal>
        <div className="flex items-baseline justify-between border-t border-canvas/15 pt-5">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-canvas/60">
            <span className="text-canvas">006</span> — L’éclaté
          </span>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-canvas/60">
            Schéma d’intention
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="editorial mt-10 max-w-2xl text-[2.2rem] leading-[1.04] text-canvas md:text-[3.4rem]">
          Pensée couche par couche.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-canvas/15 bg-ink">
          <Image
            src="/assets/arko/exterior/arko-rear.jpg"
            alt="ARKO — vue d'ensemble du volume et de ses couches"
            fill
            sizes="100vw"
            className="object-cover opacity-90"
          />
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {LAYERS.map((l) => (
            <li
              key={l.n}
              className="flex items-baseline gap-3 border-t border-canvas/15 pt-3 font-mono text-[0.8rem] uppercase tracking-[0.12em] text-canvas/75"
            >
              <span className="text-accent">{l.n}</span> {l.t}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

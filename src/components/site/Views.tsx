"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { DimLine } from "@/components/ui/DimLine";
import { Reveal } from "@/components/ui/Reveal";
import { EASE_EXPO } from "@/lib/motion";

/* SCÈNE 4 — LES VUES.
   Trois angles extérieurs en fondu enchaîné dans un cadre épinglé,
   surcadrés de cotes d'architecte (DimLine) qui rappellent le volume
   4,00 × 11,10 m. Desktop : pin + crossfade scroll-linked. Mobile /
   reduced-motion : pile verticale en clip-reveal. */
const VIEWS = [
  {
    src: "/assets/arko/exterior/arko-corner.jpg",
    tag: "L'angle vitré",
    title: "Le dehors entre par l'angle.",
    note: "Loggia en retrait, baie toute hauteur.",
  },
  {
    src: "/assets/arko/exterior/arko-forest.jpg",
    tag: "Dans la clairière",
    title: "Posée, sans s'imposer.",
    note: "Sur pilotis, empreinte légère, sol préservé.",
  },
  {
    src: "/assets/arko/exterior/arko-rear.jpg",
    tag: "Le bandeau",
    title: "La forêt en panoramique.",
    note: "Bandeau de fenêtres continu sur l'arrière.",
  },
];

export function Views() {
  const reduce = useReducedMotion();

  return (
    <section id="vues" className="bg-canvas">
      <div className="container-page py-24 md:py-36">
        <Reveal>
          <SectionTag n="002" label="Les vues" meta={`${VIEWS.length} angles`} />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="editorial mt-12 max-w-4xl text-balance text-[2.4rem] leading-[1.02] text-ink md:mt-16 md:text-[4.8rem]">
            Un volume net, sous tous les angles.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
            4,00 × 11,10 m — la même maison, trois lectures.
          </p>
        </Reveal>
      </div>

      {reduce ? <ViewsStacked /> : <ViewsPinned />}
    </section>
  );
}

/* ---------- Desktop : cadre épinglé + fondu enchaîné ---------- */
function ViewsPinned() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Bornes de bascule pour la légende (3 vues).
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const i = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
    setActive((prev) => (prev === i ? prev : i));
  });

  return (
    <div ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-ink">
        <div className="relative h-full w-full">
          {VIEWS.map((v, i) => (
            <ViewLayer
              key={v.src}
              src={v.src}
              alt={v.title}
              index={i}
              progress={scrollYProgress}
            />
          ))}

          {/* Voile bas pour la lisibilité */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent" />

          {/* Cotes d'architecte — cadre du volume */}
          <div className="pointer-events-none absolute inset-0 text-canvas/70">
            <DimLine
              label="11,10 m"
              className="absolute inset-x-[8%] bottom-[10%]"
            />
            <DimLine
              label="4,00 m"
              orientation="v"
              className="absolute bottom-[18%] left-[5%] top-[16%]"
            />
          </div>

          {/* Légende qui change avec la vue active */}
          <div className="absolute inset-x-0 bottom-0">
            <div className="container-page pb-12 md:pb-16">
              <div className="flex items-center justify-between border-t border-canvas/25 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-canvas/80">
                <span>
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(VIEWS.length).padStart(2, "0")} — {VIEWS[active].tag}
                </span>
                <span className="hidden sm:block">Render d’intention · ARKO</span>
              </div>
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE_EXPO }}
                className="mt-3 max-w-2xl text-2xl font-medium leading-snug tracking-tight text-canvas md:text-4xl [text-shadow:0_1px_22px_rgba(10,9,7,0.5)]"
              >
                {VIEWS[active].title}
              </motion.p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-canvas/80">
                {VIEWS[active].note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Une couche d'image : opacité + léger Ken Burns pilotés par le scroll. */
function ViewLayer({
  src,
  alt,
  index,
  progress,
}: {
  src: string;
  alt: string;
  index: number;
  progress: MotionValue<number>;
}) {
  // Fenêtres de fondu par tiers (chevauchement doux).
  const stops =
    index === 0
      ? [0, 0.28, 0.36]
      : index === 1
        ? [0.3, 0.38, 0.62, 0.7]
        : [0.64, 0.72, 1];
  const values =
    index === 0 ? [1, 1, 0] : index === 1 ? [0, 1, 1, 0] : [0, 1, 1];
  const opacity = useTransform(progress, stops, values);
  const scale = useTransform(progress, [0, 1], [1.04, 1.12]);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 will-change-[opacity]"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

/* ---------- Mobile / reduced-motion : pile verticale ---------- */
function ViewsStacked() {
  return (
    <div className="flex flex-col">
      {VIEWS.map((v) => (
        <div key={v.src} className="relative h-[72svh] w-full overflow-hidden bg-ink">
          <Image src={v.src} alt={v.title} fill sizes="100vw" className="object-cover" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 container-page pb-8">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-canvas/80">
              {v.tag}
            </p>
            <p className="mt-2 max-w-xl text-xl font-medium leading-snug text-canvas">
              {v.title}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

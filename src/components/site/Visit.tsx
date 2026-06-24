"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal } from "@/components/ui/Reveal";
import { VideoScrub } from "@/components/ui/VideoScrub";
import { EASE_EXPO } from "@/lib/motion";

/* SCÈNE 5 — VISITE.
   Intérieurs en scroll horizontal épinglé (le scroll vertical pilote la
   translation latérale), chaque vue en léger Ken Burns + légende en
   mask-reveal. Puis un 360° scrubbé (la vidéo, pilotée au scroll : 1,4 Mo
   vs 4,5–26 Mo en frames). Mobile / reduced-motion : pile verticale + poster. */
const ROOMS = [
  {
    src: "/assets/arko/interior/kitchen.jpg",
    tag: "Séjour-cuisine",
    title: "Cuisine noire, plan marbre.",
    note: "Îlot ouvert, bandeau vitré sur la forêt.",
  },
  {
    src: "/assets/arko/interior/bedroom.jpg",
    tag: "La chambre",
    title: "Le calme, cadré.",
    note: "Une fenêtre comme un tableau, la lumière du matin.",
  },
  {
    src: "/assets/arko/interior/bathroom.jpg",
    tag: "La salle d'eau",
    title: "Net, lumineux, sans superflu.",
    note: "Miroir rond, plan suspendu. Compacte, jamais étriquée.",
  },
];

export function Visit() {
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
    <section id="visite" className="bg-canvas">
      <div className="container-page py-24 md:py-36">
        <Reveal>
          <SectionTag n="003" label="Visitez la maison" meta={`${ROOMS.length} pièces`} />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="editorial mt-12 max-w-4xl text-balance text-[2.4rem] leading-[1.02] text-ink md:mt-16 md:text-[4.8rem]">
            Pièce après pièce, on entre.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
            {pinnable
              ? "Faites défiler — la visite avance latéralement."
              : "Faites défiler — une pièce après l'autre."}
          </p>
        </Reveal>
      </div>

      {pinnable ? <RoomsHorizontal /> : <RoomsStacked />}

      {/* 360° — la maison tourne au scroll (vidéo pilotée) */}
      <VideoScrub
        src="/assets/arko/video/turntable.mp4"
        poster="/assets/arko/video/turntable-poster.jpg"
        alt="ARKO — vue 360° du volume"
        heightVh={240}
        fit="cover"
        className="bg-ink"
        overlay={(p) => (
          <>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/70 to-transparent" />
            <div className="container-page pointer-events-none absolute inset-x-0 top-[8vh] flex items-baseline justify-between">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-canvas/70">
                Vue 360°
              </span>
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-canvas/70">
                Série 01
              </span>
            </div>
            <div className="container-page pointer-events-none absolute inset-x-0 bottom-[7vh]">
              <div className="h-px w-full bg-canvas/20">
                <div
                  className="h-px bg-canvas transition-[width] duration-75"
                  style={{ width: `${Math.round(p * 100)}%` }}
                />
              </div>
              <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-canvas/60">
                Faites défiler — le volume tourne.
              </p>
            </div>
          </>
        )}
      />
    </section>
  );
}

/* ---------- Desktop : track horizontal épinglé ---------- */
function RoomsHorizontal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const n = ROOMS.length;
  // Track de largeur n×100vw ; on translate de -((n-1)/n)×100%.
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(100 * (n - 1)) / n}%`],
  );

  return (
    <div ref={ref} className="relative" style={{ height: `${n * 100}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-ink">
        <motion.div
          style={{ x, width: `${n * 100}vw` }}
          className="flex h-full"
        >
          {ROOMS.map((r, i) => (
            <RoomPanel
              key={r.src}
              room={r}
              index={i}
              total={n}
              progress={scrollYProgress}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function RoomPanel({
  room,
  index,
  total,
  progress,
}: {
  room: (typeof ROOMS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const center = total > 1 ? index / (total - 1) : 0;
  // Bornes de révélation bornées à [0,1], strictement croissantes
  // (offsets négatifs/non normalisés → crash WAAPI de framer).
  const revealStart = Math.max(0, center - 0.14);
  const revealEnd = Math.max(revealStart + 0.04, center - 0.02);
  // Parallaxe interne : l'image glisse un peu moins vite que le cadre.
  const imgX = useTransform(progress, [0, 1], ["-3%", "3%"]);
  // Ken Burns doux, monotone (sortie croissante).
  const scale = useTransform(progress, [0, 1], [1.05, 1.12]);
  // Mask-reveal de la légende quand le panneau arrive au centre.
  const capY = useTransform(progress, [revealStart, revealEnd], [60, 0]);
  const capOpacity = useTransform(progress, [revealStart, revealEnd], [0, 1]);

  return (
    <div className="relative h-full w-screen shrink-0 overflow-hidden">
      <motion.div style={{ x: imgX, scale }} className="absolute inset-[-4%]">
        <Image
          src={room.src}
          alt={room.title}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent" />

      <div className="absolute inset-x-0 bottom-0">
        <div className="container-page pb-12 md:pb-16">
          <div className="flex items-center justify-between border-t border-canvas/25 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-canvas/80">
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")} — {room.tag}
            </span>
            <span className="hidden sm:block">Render d’intention · ARKO</span>
          </div>
          <div className="mt-3 overflow-hidden">
            <motion.p
              style={{ y: capY, opacity: capOpacity }}
              className="max-w-2xl text-2xl font-medium leading-snug tracking-tight text-canvas md:text-4xl [text-shadow:0_1px_22px_rgba(10,9,7,0.5)]"
            >
              {room.title}
            </motion.p>
          </div>
          <motion.p
            style={{ opacity: capOpacity }}
            className="mt-2 max-w-md text-sm leading-relaxed text-canvas/80"
          >
            {room.note}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Mobile / reduced-motion : pile verticale ---------- */
function RoomsStacked() {
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-col">
      {ROOMS.map((r) => (
        <div
          key={r.src}
          className="relative h-[72svh] w-full overflow-hidden bg-ink"
        >
          <Image src={r.src} alt={r.title} fill sizes="100vw" className="object-cover" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 to-transparent" />
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18, clipPath: "inset(0 0 12% 0)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.8, ease: EASE_EXPO }}
            className="absolute inset-x-0 bottom-0 container-page pb-8"
          >
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-canvas/80">
              {r.tag}
            </p>
            <p className="mt-2 max-w-xl text-xl font-medium leading-snug text-canvas">
              {r.title}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-canvas/80">
              {r.note}
            </p>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

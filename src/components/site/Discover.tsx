"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { GALLERY } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

export function Discover() {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const Header = (
    <div className="container-page pt-20 md:pt-28">
      <Reveal>
        <p className="eyebrow">Découvrir</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-3xl text-balance kinetic [font-size:var(--text-h1)]">
          Pièce après pièce, on entre.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-5 max-w-md text-muted">
          Six regards sur l'ARKO. Faites défiler pour la traverser.
        </p>
      </Reveal>
    </div>
  );

  // Repli mouvement réduit : grille verticale
  if (reduce) {
    return (
      <section id="decouvrir" className="bg-canvas pb-24">
        {Header}
        <div className="container-page mt-12 grid gap-8 md:grid-cols-2">
          {GALLERY.map((g) => (
            <Card key={g.id} item={g} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="decouvrir" className="bg-canvas">
      {Header}
      {/* Spacer vertical qui pilote le défilement horizontal */}
      <div ref={wrapRef} className="relative mt-12 h-[420vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex gap-6 pl-[clamp(1.25rem,4vw,4rem)] pr-[40vw] will-change-transform"
          >
            {GALLERY.map((g, i) => (
              <div
                key={g.id}
                className="relative w-[78vw] shrink-0 sm:w-[56vw] lg:w-[40vw]"
              >
                <Card item={g} index={i} />
              </div>
            ))}
          </motion.div>

          {/* Barre de progression */}
          <div className="container-page mt-8">
            <div className="h-px w-full bg-line">
              <motion.div
                style={{ width: progress }}
                className="h-px bg-accent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({
  item,
  index,
}: {
  item: (typeof GALLERY)[number];
  index?: number;
}) {
  return (
    <figure className="group">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface">
        <Image
          src={item.src}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 56vw, 40vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-canvas/90 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink backdrop-blur">
          {item.tag}
        </span>
        {index !== undefined && (
          <span className="absolute bottom-4 right-4 font-mono text-xs text-white/80 mix-blend-difference">
            {String(index + 1).padStart(2, "0")} / {GALLERY.length}
          </span>
        )}
      </div>
      <figcaption className="mt-4 max-w-md">
        <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
      </figcaption>
    </figure>
  );
}

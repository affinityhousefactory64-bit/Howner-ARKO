"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { GALLERY } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

/* « Découvrir » — galerie plein cadre, une image par écran, ratio cinéma,
   parallaxe lente, légende mono discrète. Pas de grille de vignettes. */
export function Discover() {
  return (
    <section id="decouvrir" className="bg-canvas">
      {/* Titre de section (un seul grand titre) */}
      <div className="container-page py-24 md:py-36">
        <Reveal>
          <div className="rule flex items-baseline justify-between pt-5">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              003 — Découvrir
            </span>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              {GALLERY.length} vues
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="editorial mt-12 max-w-4xl text-balance text-[2.4rem] leading-[1.02] text-ink md:mt-16 md:text-[5rem]">
            Pièce après pièce, on entre.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
            Six regards sur l'ARKO. Faites défiler — une vue par écran.
          </p>
        </Reveal>
      </div>

      {/* Panneaux plein cadre */}
      {GALLERY.map((item, i) => (
        <GalleryPanel key={item.id} item={item} index={i + 1} total={GALLERY.length} />
      ))}
    </section>
  );
}

function GalleryPanel({
  item,
  index,
  total,
}: {
  item: (typeof GALLERY)[number];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", reduce ? "-7%" : "7%"]);

  return (
    <div ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ink">
      <motion.div style={{ y }} className="absolute inset-[-7%]">
        <Image
          src={item.src}
          alt={item.title}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* scrim pour la légende */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />

      {/* légende mono discrète + intro courte */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-page pb-10 md:pb-14">
          <div className="flex items-center justify-between border-t border-white/20 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/70">
            <span>
              {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")} — {item.tag}
            </span>
            <span className="hidden sm:block">ARKO · Série 01</span>
          </div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-2xl text-xl font-medium leading-snug tracking-tight text-white md:text-3xl"
          >
            {item.title}
          </motion.p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/65">
            {item.text}
          </p>
        </div>
      </div>
    </div>
  );
}

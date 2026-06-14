"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { BRAND } from "@/lib/site";
import { Button, Arrow } from "@/components/ui/Button";
import { Gauge } from "@/components/ui/Gauge";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  /* Ken Burns lent : l'image plein cadre respire au scroll (scale only →
     aucune bordure révélée). reduced-motion → immobile. */
  const scale = useTransform(scrollYProgress, [0, 1], [1.03, reduce ? 1.03 : 1.12]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden bg-canvas"
    >
      {/* Média plein cadre — la maison, en grand (Ken Burns lent au scroll) */}
      <motion.div
        style={reduce ? undefined : { scale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/assets/arko/hero/hero.jpg"
          alt="ARKO — maison d'architecte posée dans la forêt, lumière du matin"
          fill
          priority
          quality={72}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Voiles clairs (Argile) : lisibilité du texte encre, haut et bas */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-canvas via-canvas/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-canvas via-canvas/80 to-transparent" />

      {/* Contenu, par-dessus l'image */}
      <div className="relative z-10 flex min-h-[100svh] flex-col pt-20 md:pt-24">
        {/* Haut — index + lieu, puis ARKO (sur le voile clair = lisible) */}
        <div className="container-page pt-4">
          <div className="flex items-baseline justify-between">
            <motion.span
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.1 }}
            >
              001 — Le modèle
            </motion.span>
            <motion.span
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.15 }}
            >
              {BRAND.location}
            </motion.span>
          </div>

          <h1
            aria-label="ARKO"
            className="editorial mt-6 select-none text-ink md:mt-8"
            style={{ fontSize: "var(--text-display)" }}
          >
            {Array.from(BRAND.model).map((c, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={reduce ? false : { opacity: 0, y: "0.4em" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.2 + i * 0.07 }}
              >
                {c}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* Rail bas — baseline + CTA + jauge, collé en bas */}
        <motion.div
          className="container-page mt-auto pb-8"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.6 }}
        >
          <div className="rule grid grid-cols-1 gap-8 pt-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="editorial max-w-xl text-balance text-[2rem] leading-[1.05] text-ink md:text-[2.9rem]">
                {BRAND.baseline}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                {BRAND.subline}
              </p>
            </div>

            <div className="flex flex-col gap-5 md:col-span-5 md:items-end">
              <div className="flex flex-wrap items-center gap-3 md:justify-end">
                <Button href="#reserver" variant="accent">
                  Réserver — {BRAND.deposit.toLocaleString("fr-FR")} €
                  <Arrow />
                </Button>
                <Button href="#terrain" variant="outline">
                  Tester mon terrain
                </Button>
              </div>
              <Gauge
                reserved={BRAND.reserved}
                total={BRAND.total}
                variant="mini"
                className="md:justify-end"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

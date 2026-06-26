"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useVelocity,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { BRAND } from "@/lib/site";
import { Button, Arrow } from "@/components/ui/Button";
import { Gauge } from "@/components/ui/Gauge";
import { Countdown } from "@/components/ui/Countdown";
import { EASE_EXPO } from "@/lib/motion";

/* SCÈNE 2 — HERO orchestré.
   Le volume détouré (arko-cutout.png) est le LCP (priority). Au chargement :
   le volume monte de 24px + scale 1.04→1, « ARKO » se révèle en masque par
   ligne et CHEVAUCHE le haut du volume (effet couverture). Au scroll :
   parallaxe (volume plus lent que le titre) + léger skew lié à la vélocité.
   Hand-off naturel vers <RevealScrub> (film-scrub) juste après. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallaxe : le volume défile plus lentement, le titre s'échappe vers le haut.
  const cutoutY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const cutoutScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.05]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -48]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  // Skew léger lié à la vélocité de scroll (desktop ; nul en reduced-motion).
  const velocity = useVelocity(scrollY);
  const skewRaw = useTransform(
    velocity,
    [-2200, 0, 2200],
    [reduce ? 0 : 2.4, 0, reduce ? 0 : -2.4],
  );
  const skew = useSpring(skewRaw, { stiffness: 120, damping: 20, mass: 0.4 });

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 md:pt-32"
    >
      {/* Rail haut — repère de section + lieu */}
      <div className="container-page flex items-baseline justify-between pt-4">
        <motion.span
          className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
        >
          <span className="text-ink">001</span> — Le modèle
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

      {/* Masthead + volume : « ARKO » chevauche le haut du volume détouré */}
      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center">
        <motion.h1
          aria-label={BRAND.model}
          style={{ y: titleY }}
          className="editorial relative z-20 select-none text-center text-ink"
        >
          <span className="block overflow-hidden pb-[0.12em]">
            <motion.span
              className="inline-block"
              style={{ fontSize: "var(--text-display)" }}
              initial={reduce ? false : { y: "112%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, ease: EASE_EXPO, delay: 0.2 }}
            >
              {BRAND.model}
            </motion.span>
          </span>
        </motion.h1>

        {/* Pas d'animation d'opacité ici : le cutout = LCP, il doit être peint
            au SSR (jamais masqué par une anim JS). Seule la parallaxe scroll. */}
        <motion.figure
          style={{ y: cutoutY, scale: cutoutScale, skewY: skew }}
          className="relative z-10 -mt-[clamp(2.5rem,8vw,8.5rem)] flex w-full flex-col items-center"
        >
          <Image
            src="/assets/arko/exterior/arko-cutout-trim.png"
            alt="ARKO — volume bas, bardage vertical anthracite, baie en tableau profond"
            width={863}
            height={369}
            priority
            sizes="(max-width: 768px) 92vw, 820px"
            className="h-auto w-[min(92vw,820px)] object-contain drop-shadow-[0_40px_60px_rgba(26,25,21,0.18)]"
          />
          <figcaption className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
            Render d’intention — visuel non contractuel
          </figcaption>
        </motion.figure>
      </div>

      {/* Rail bas — baseline + CTA + compte à rebours + jauge */}
      {/* Rail peint au SSR (pas d'opacité JS) : la baseline est un candidat LCP.
          Entrée en translation seule ; la parallaxe d'opacité reste au scroll. */}
      <motion.div
        className="container-page pb-8"
        style={{ opacity: fade }}
        initial={reduce ? false : { y: 20 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease: EASE_EXPO, delay: 0.4 }}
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
            <Countdown
              deadline={BRAND.serie01Deadline}
              className="md:justify-end"
            />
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
    </section>
  );
}

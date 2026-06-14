"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { BRAND } from "@/lib/site";
import { Button, Arrow } from "@/components/ui/Button";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const houseY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const wordY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Parallaxe au pointeur
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tx = useSpring(mx, { stiffness: 60, damping: 18 });
  const ty = useSpring(my, { stiffness: 60, damping: 18 });

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 26);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 16);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 md:pt-28"
    >
      {/* Rail haut : eyebrow + méta */}
      <div className="container-page flex items-start justify-between">
        <motion.p
          className="eyebrow max-w-[14rem]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          {BRAND.maker} · {BRAND.series} — {BRAND.total} exemplaires numérotés
        </motion.p>
        <motion.p
          className="hidden text-right font-mono text-xs leading-relaxed text-muted sm:block"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          {BRAND.area}
          <br />
          {BRAND.footprint}
          <br />
          T2 · prête à vivre
        </motion.p>
      </div>

      {/* Scène centrale : wordmark + maison flottante */}
      <div className="relative flex flex-1 items-center justify-center">
        <motion.h1
          aria-label={`${BRAND.model}`}
          style={{ y: wordY }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[58%] select-none text-center font-semibold kinetic text-ink/[0.92]"
        >
          <span
            className="block"
            style={{ fontSize: "var(--text-display)" }}
          >
            {Array.from(BRAND.model).map((c, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: "0.5em" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.15 + i * 0.08,
                }}
              >
                {c}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        <motion.div
          style={{ y: houseY }}
          className="relative z-10 w-[min(94vw,1100px)]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        >
          <motion.div style={{ x: tx, y: ty }}>
            <Image
              src="/assets/arko/exterior/arko-cutout.png"
              alt="La maison ARKO — cube anthracite à angle vitré, terrasse bois"
              width={1600}
              height={1200}
              priority
              sizes="(max-width: 768px) 94vw, 1100px"
              className="h-auto w-full drop-shadow-[0_40px_60px_rgba(21,20,15,0.12)]"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Rail bas : baseline + CTA + jauge */}
      <motion.div
        style={{ opacity: fade }}
        className="container-page pb-10"
      >
        <div className="flex flex-col gap-8 border-t border-line pt-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <motion.h2
              className="text-balance text-[1.6rem] font-medium leading-tight tracking-tight md:text-[2.1rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            >
              {BRAND.baseline}
            </motion.h2>
            <p className="mt-3 font-mono text-xs text-muted">
              {BRAND.area} · {BRAND.footprint} · livrée prête à vivre
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button href="#reserver" variant="accent">
              Réserver — {BRAND.deposit.toLocaleString("fr-FR")} €
              <Arrow />
            </Button>
            <Button href="#terrain" variant="outline">
              Tester mon terrain
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

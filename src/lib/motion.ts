/* ============================================================
   HOWNER / ARKO — grammaire de mouvement centralisée.
   Une seule signature : EXPO out, 0.6–1.1 s, stagger 60–90 ms.
   transform + opacity uniquement. Pas de spring qui rebondit
   sur de l'architecture. reduced-motion = états finaux figés
   (géré côté composant via useReducedMotion / prefersReducedMotion).
   ============================================================ */

import type { Variants, Transition } from "framer-motion";

/** Easing signature — expo-out. */
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

/** Durées (s). */
export const DUR = { fast: 0.6, base: 0.9, slow: 1.1 } as const;

/** Décalage inter-éléments (s) — 75 ms, milieu de la fourchette 60–90. */
export const STAGGER = 0.075;

/** Fenêtre d'apparition au scroll (révélation une seule fois). */
export const VIEWPORT_ONCE = { once: true, margin: "-12% 0px -10% 0px" } as const;

/** Transition tween signature. */
export const tween = (duration: number = DUR.base, delay = 0): Transition => ({
  duration,
  delay,
  ease: EASE_EXPO,
});

/* ---------- Variants réutilisables ----------
   Les variants à custom `(i)` se pilotent avec la prop `custom={index}`
   pour cascader sans conteneur Stagger. */

/** Montée douce + fondu. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: tween(DUR.base, i * STAGGER),
  }),
};

/** Révélation par masque (clip-path bas) — le bloc « se dépose ». */
export const clipReveal: Variants = {
  hidden: { opacity: 0, y: 22, clipPath: "inset(0 0 14% 0)" },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: tween(DUR.base, i * STAGGER),
  }),
};

/* ---------- Mask-reveal PAR LIGNE ----------
   Titres révélés ligne à ligne (jamais lettre par lettre).
   `maskParent` sur le conteneur, `maskLine` sur chaque ligne
   enveloppée dans un `overflow-hidden`. */
export const maskParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER, delayChildren: 0.04 } },
};
export const maskLine: Variants = {
  hidden: { y: "112%" },
  show: { y: "0%", transition: tween(DUR.slow) },
};

/* ---------- Conteneur stagger générique ---------- */
export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER, delayChildren: 0.05 } },
};
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: tween(DUR.fast) },
};

/** Lecture synchrone de prefers-reduced-motion (hors React :
    boucles rAF de scrub / scroll-linked). SSR-safe. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

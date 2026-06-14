"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Arrow } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Mode = "adresse" | "annonce";
type Phase = "idle" | "loading" | "done";

const STEPS = [
  "Localisation de l'adresse",
  "Identification de la parcelle",
  "Lecture du zonage d'urbanisme",
  "Analyse du règlement",
];

export function LandTool() {
  const [mode, setMode] = useState<Mode>("adresse");
  const [value, setValue] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);

  // Résultat simulé (Phase 1 — sans backend). Vert si la saisie contient
  // un code postal plausible, sinon orange (à affiner). Démonstration.
  const result: "green" | "amber" =
    /\b\d{5}\b/.test(value) ? "green" : "amber";

  const run = () => {
    if (!value.trim()) return;
    setPhase("loading");
    setStep(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= STEPS.length) {
        clearInterval(id);
        setTimeout(() => setPhase("done"), 450);
      }
    }, 650);
  };

  return (
    <section id="terrain" className="bg-ink py-20 text-canvas md:py-28">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow text-canvas/60">Votre terrain</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-3xl text-balance kinetic text-canvas/95 [font-size:var(--text-h1)]">
            Est-ce possible chez vous ?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-md text-canvas/60">
            Une adresse ou le lien d'une annonce suffit. On vérifie la parcelle,
            le zonage et les règles d'urbanisme.
          </p>
        </Reveal>

        <div className="mt-12 max-w-2xl rounded-2xl border border-canvas/15 bg-canvas/[0.03] p-6 md:p-8">
          {/* mode */}
          <div className="flex gap-2">
            {(
              [
                ["adresse", "Une adresse"],
                ["annonce", "Un lien d'annonce"],
              ] as [Mode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setPhase("idle");
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition-colors",
                  mode === m
                    ? "bg-canvas text-ink"
                    : "border border-canvas/20 text-canvas/60 hover:text-canvas",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {/* saisie */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setPhase("idle");
              }}
              onKeyDown={(e) => e.key === "Enter" && run()}
              placeholder={
                mode === "adresse"
                  ? "12 chemin des Pins, 33000 Bordeaux"
                  : "Collez l'URL de l'annonce"
              }
              className="w-full rounded-full border border-canvas/20 bg-transparent px-5 py-3.5 text-sm text-canvas placeholder:text-canvas/35 outline-none transition-colors focus:border-canvas/50"
            />
            <Button onClick={run} variant="accent" className="shrink-0">
              Pré-analyser
              <Arrow />
            </Button>
          </div>

          {/* progression / résultat */}
          <AnimatePresence mode="wait">
            {phase === "loading" && (
              <motion.ul
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-6 space-y-2.5"
              >
                {STEPS.map((s, i) => (
                  <li
                    key={s}
                    className={cn(
                      "flex items-center gap-3 font-mono text-xs transition-colors",
                      i < step ? "text-canvas" : "text-canvas/35",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded-full border",
                        i < step
                          ? "border-accent bg-accent text-ink"
                          : "border-canvas/25",
                      )}
                    >
                      {i < step && (
                        <svg width="9" height="9" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8.5l3 3L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                    {s}
                  </li>
                ))}
              </motion.ul>
            )}

            {phase === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 rounded-xl border border-canvas/15 bg-canvas/[0.04] p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      result === "green" ? "bg-accent" : "bg-amber-400",
                    )}
                  />
                  <p className="font-medium">
                    {result === "green"
                      ? "A priori favorable"
                      : "À étudier ensemble"}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-canvas/65">
                  {result === "green"
                    ? "La parcelle semble compatible avec l'implantation d'une ARKO. Réservez votre exemplaire — on confirme tout en détail ensuite."
                    : "Quelques points méritent un échange (zonage, accès, servitudes). Réservons une visio de 30 min pour y voir clair."}
                </p>
                <div className="mt-4">
                  {result === "green" ? (
                    <Button href="#reserver" variant="accent">
                      Réserver mon exemplaire
                      <Arrow />
                    </Button>
                  ) : (
                    <Button href="#reserver" variant="outline" className="border-canvas/25 text-canvas hover:border-canvas/60">
                      Réserver une visio de 30 min
                      <Arrow />
                    </Button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-5 font-mono text-[0.68rem] leading-relaxed text-canvas/40">
            Pré-analyse indicative — validation finale avec notre architecte
            intégrée.
          </p>
        </div>
      </div>
    </section>
  );
}

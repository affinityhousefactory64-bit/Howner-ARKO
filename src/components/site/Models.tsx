"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MODELS } from "@/lib/site";
import { useConfig } from "./config-store";
import { SectionTag } from "@/components/ui/SectionTag";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { EASE_EXPO } from "@/lib/motion";

/* SCÈNE — LES MODÈLES (diptyque).
   Là où les deux modèles se matérialisent. Choisir une carte écrit le modèle
   dans le store : caractéristiques, prix et réservation suivent. Cote de l'emprise
   qui se trace (stroke-dashoffset) à la sélection. One n'a pas de cote réelle
   (footprint null) → on affiche la surface, jamais une dimension inventée. */
const eur = (n: number) => n.toLocaleString("fr-FR");

export function Models() {
  const { model, setModel } = useConfig();

  return (
    <section id="modeles" className="bg-canvas py-24 md:py-36">
      <div className="container-page">
        <Reveal>
          <SectionTag n="004" label="Les modèles" meta="Deux surfaces" />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="editorial mt-12 max-w-4xl text-balance text-[2.4rem] leading-[1.02] text-ink md:mt-16 md:text-[4.8rem]">
            Deux maisons. Le même soin.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
            Choisissez l’échelle — caractéristiques, prix et réservation
            s’ajustent à votre modèle.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
          {MODELS.map((m) => (
            <ModelCard
              key={m.id}
              m={m}
              active={model === m.id}
              onSelect={() => setModel(m.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ModelCard({
  m,
  active,
  onSelect,
}: {
  m: (typeof MODELS)[number];
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        "group relative block overflow-hidden rounded-2xl border bg-surface text-left transition-colors duration-300",
        active ? "border-accent" : "border-line hover:border-ink/30",
      )}
    >
      {/* Indicateur de sélection qui glisse d'une carte à l'autre */}
      {active && (
        <motion.span
          layoutId="model-pick"
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          className="absolute inset-x-0 top-0 z-20 h-[3px] bg-accent"
        />
      )}

      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={m.hero}
          alt={`${m.name} — ${m.area}`}
          fill
          sizes="(max-width: 768px) 92vw, 44vw"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
        <span className="absolute left-4 top-4 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-canvas/75">
          Render d’intention
        </span>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
          <div>
            <p className="editorial text-3xl text-canvas md:text-4xl">{m.name}</p>
            <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-canvas/85">
              {m.area} · {m.config}
            </p>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-full px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] transition-colors",
              active
                ? "bg-accent text-white"
                : "bg-canvas/85 text-ink group-hover:bg-canvas",
            )}
          >
            {active ? "Sélectionné" : "Choisir"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4 p-5 md:p-6">
        <Fig k="Configuration" v={m.config} />
        <Fig k="Série 01" v={`${m.units} ex.`} />
        <Fig k="Dès" v={`${eur(m.price)} €`} accent />
        <Fig k="Livraison" v="12 sem." />
      </div>

      {/* Cote de l'emprise qui se trace à la sélection (ou surface si pas de cote) */}
      <FootprintCote active={active} footprint={m.footprint} area={m.area} />

      <p className="px-5 pb-6 text-sm leading-relaxed text-muted md:px-6">
        {m.baseline}
      </p>
    </button>
  );
}

function Fig({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="border-t border-line pt-3">
      <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
        {k}
      </p>
      <p
        className={cn(
          "mt-1 text-lg",
          accent ? "text-accent" : "text-ink",
        )}
      >
        {v}
      </p>
    </div>
  );
}

function FootprintCote({
  active,
  footprint,
  area,
}: {
  active: boolean;
  footprint: string | null;
  area: string;
}) {
  const label = footprint ?? area;
  const isDim = !!footprint;
  return (
    <div className="px-5 pb-2 md:px-6">
      <svg
        viewBox="0 0 240 12"
        className="h-3 w-full max-w-[260px] text-accent"
        aria-hidden
        preserveAspectRatio="none"
      >
        {/* embouts */}
        <line x1="1" y1="2" x2="1" y2="10" stroke="currentColor" strokeWidth="1" />
        <line
          x1="239"
          y1="2"
          x2="239"
          y2="10"
          stroke="currentColor"
          strokeWidth="1"
        />
        {/* trait qui se trace */}
        <motion.line
          x1="1"
          y1="6"
          x2="239"
          y2="6"
          stroke="currentColor"
          strokeWidth="1"
          initial={false}
          animate={{ pathLength: active ? 1 : 0.001 }}
          transition={{ duration: 0.9, ease: EASE_EXPO }}
        />
      </svg>
      <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
        {isDim ? `Emprise ${label}` : `Surface ${label}`}
      </p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, CONFIG, PRICING, MODELS, getModel } from "@/lib/site";
import { Gauge } from "@/components/ui/Gauge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { Button, Arrow } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useConfig, eur } from "./config-store";

/* SCÈNE — RÉSERVER (tunnel type Tesla).
   Exemplaire NUMÉROTÉ par modèle (12 One / 5 Max), acompte remboursable
   imputé sur le 1er appel, échéancier 10/30/40/20, étape suivante = visio.
   AUCUN paiement réel ni donnée bancaire ici. */
const SCHEDULE = [10, 30, 40, 20];

export function Reservation() {
  const { model, setModel } = useConfig();
  const m = getModel(model);
  const units = m.units;
  const reserved = m.reserved;
  const soldOut = reserved >= units;
  const deposit = BRAND.deposit;

  const [slot, setSlot] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  // Numéro valide pour le modèle courant (sinon on invite à choisir).
  const validSlot = slot && slot > reserved && slot <= units ? slot : null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validSlot) return;
    setSent(true); // Phase 1 : aucune transaction réelle, aucun backend.
  };

  return (
    <section id="reserver" className="bg-surface py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <SectionTag n="014" label="Réserver" meta="Série 01" />
        </Reveal>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Gauche : promesse + jauge + échéancier + récap */}
          <div>
            <Reveal delay={0.05}>
              <h2 className="text-balance kinetic [font-size:var(--text-h1)]">
                {soldOut
                  ? `${m.name} — complet.`
                  : "Réservez votre exemplaire numéroté."}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-muted">
                {units} {m.name} sur ce cycle. Ni un de plus. Acompte{" "}
                {deposit.toLocaleString("fr-FR")} € remboursable, imputé sur le
                1er appel.
              </p>
            </Reveal>

            <div className="mt-10">
              <Gauge reserved={reserved} total={units} />
            </div>

            {/* Échéancier 10/30/40/20 */}
            <div className="mt-8">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                Échéancier
              </p>
              <div className="mt-3 flex h-1.5 w-full overflow-hidden rounded-full">
                {SCHEDULE.map((p, i) => (
                  <span
                    key={i}
                    style={{
                      width: `${p}%`,
                      background: "var(--color-accent)",
                      opacity: 0.45 + i * 0.18,
                    }}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-[0.7rem] text-muted">
                {SCHEDULE.join(" / ")} % — détail communiqué avant signature.
              </p>
            </div>

            <ConfigRecap />
          </div>

          {/* Droite : modèle + numéro + formulaire */}
          <div className="rounded-2xl border border-line bg-canvas p-6 md:p-8">
            {sent ? (
              <Confirmation slot={validSlot} />
            ) : (
              <>
                {/* Choix du modèle */}
                <p className="eyebrow mb-3">Votre modèle</p>
                <div className="grid grid-cols-2 gap-2">
                  {MODELS.map((mm) => (
                    <button
                      key={mm.id}
                      onClick={() => {
                        setModel(mm.id);
                        setSlot(null);
                      }}
                      aria-pressed={model === mm.id}
                      className={cn(
                        "rounded-xl border px-4 py-3 text-left transition-colors",
                        model === mm.id
                          ? "border-accent bg-accent/5"
                          : "border-line hover:border-ink/30",
                      )}
                    >
                      <span className="block text-sm font-medium text-ink">
                        {mm.name}
                      </span>
                      <span className="font-mono text-[0.7rem] text-muted">
                        {mm.area} · dès {mm.price.toLocaleString("fr-FR")} €
                      </span>
                    </button>
                  ))}
                </div>

                {soldOut ? (
                  <div className="mt-7">
                    <Waitlist model={m.name} units={units} />
                  </div>
                ) : (
                  <>
                    <p className="eyebrow mb-3 mt-7">
                      Numéro disponible — {m.name}
                    </p>
                    <div className="grid grid-cols-6 gap-2">
                      {Array.from({ length: units }).map((_, i) => {
                        const n = i + 1;
                        const taken = i < reserved;
                        const active = validSlot === n;
                        return (
                          <button
                            key={n}
                            disabled={taken}
                            onClick={() => setSlot(n)}
                            className={cn(
                              "aspect-square rounded-lg border font-mono text-sm tabular-nums transition-all",
                              taken &&
                                "cursor-not-allowed border-line bg-ink/[0.04] text-muted/40 line-through",
                              !taken &&
                                !active &&
                                "border-line text-ink hover:border-accent hover:text-accent",
                              active && "border-accent bg-accent text-white",
                            )}
                          >
                            {String(n).padStart(2, "0")}
                          </button>
                        );
                      })}
                    </div>

                    <form onSubmit={submit} className="mt-7 space-y-3">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field name="prenom" placeholder="Prénom" />
                        <Field name="nom" placeholder="Nom" />
                      </div>
                      <Field name="email" type="email" placeholder="Email" required />
                      <Field name="tel" type="tel" placeholder="Téléphone" />

                      <Button
                        variant="accent"
                        magnetic={false}
                        className="mt-2 w-full justify-center disabled:opacity-40"
                      >
                        {validSlot
                          ? `Réserver le n°${String(validSlot).padStart(2, "0")} — ${deposit.toLocaleString("fr-FR")} € remboursables`
                          : "Choisissez un numéro ci-dessus"}
                        <Arrow />
                      </Button>

                      <p className="mt-3 text-center text-xs leading-relaxed text-muted">
                        Remboursable. Sans engagement de construction.
                        <br className="hidden sm:block" /> Prochaine étape : visio
                        30 min avec notre architecte intégrée.
                      </p>
                    </form>

                    <LegalNote />
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ConfigRecap() {
  const c = useConfig();
  const m = getModel(c.model);
  const claddingLabel =
    CONFIG.cladding.find((x) => x.id === c.cladding)?.label ?? "";
  const packs = PRICING.options
    .filter((o) => c.options.includes(o.id))
    .map((o) => o.label);
  const extras = [
    c.terrasseM2 > 0 ? `terrasse ${c.terrasseM2} m²` : null,
    ...packs,
  ].filter(Boolean);

  return (
    <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-baseline justify-between">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
          Votre configuration
        </p>
        <a
          href="#configurer"
          className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent"
        >
          Ajuster →
        </a>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink">
        {m.name} {m.area} · bardage {claddingLabel.toLowerCase()}
        {extras.length ? ` · ${extras.join(" · ")}` : ""}
      </p>
      <div className="mt-4 space-y-1.5 border-t border-line pt-3 font-mono text-sm">
        <div className="flex items-baseline justify-between">
          <span className="text-muted">Votre Arko</span>
          <span className="text-ink">{eur(c.houseTotal)} TTC</span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-muted">Livraison estimée</span>
          <span className="text-ink">
            {c.delivery != null ? eur(c.delivery) : "à estimer"}
          </span>
        </div>
        {c.delivery != null && (
          <div className="flex items-baseline justify-between border-t border-line pt-2">
            <span className="font-medium text-ink">Total estimé</span>
            <span className="text-ink">{eur(c.grandTotal)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  name,
  type = "text",
  placeholder,
  required,
}: {
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <input
      name={name}
      type={type}
      required={required}
      placeholder={placeholder}
      className="w-full rounded-full border border-line bg-surface px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
    />
  );
}

function LegalNote() {
  return (
    <p className="mt-4 text-[0.68rem] leading-relaxed text-muted">
      Acompte de réservation de {BRAND.deposit.toLocaleString("fr-FR")} € —
      remboursable, imputé sur le 1er appel. CGV et garanties remises avant
      signature.
    </p>
  );
}

function Confirmation({ slot }: { slot: number | null }) {
  const c = useConfig();
  const m = getModel(c.model);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-start py-6"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M5 12.5l4 4L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <h3 className="mt-5 text-xl font-medium tracking-tight">
        Demande enregistrée
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {slot
          ? `Le n°${String(slot).padStart(2, "0")} de votre ${m.name} vous est pré-attribué. `
          : ""}
        Configuration : {m.name} {m.area} — votre Arko {eur(c.houseTotal)} TTC
        {c.delivery != null ? ` + livraison ${eur(c.delivery)}` : ""}. Prochaine
        étape : 30 min en visio avec notre architecte intégrée pour valider votre
        projet.
      </p>
      <p className="mt-4 font-mono text-[0.68rem] text-muted">
        Aperçu — aucun paiement n’est encore activé.
      </p>
    </motion.div>
  );
}

function Waitlist({ model, units }: { model: string; units: number }) {
  const [sent, setSent] = useState(false);
  return (
    <div>
      <p className="eyebrow mb-3">Liste prioritaire</p>
      <h3 className="text-xl font-medium tracking-tight">
        Les {units} {model} sont pris ? Rejoignez la liste prioritaire.
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Laissez votre email : vous serez prévenu·e en priorité pour la suite.
      </p>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.p
            key="ok"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-5 text-sm text-accent"
          >
            C’est noté — merci. On revient vers vous.
          </motion.p>
        ) : (
          <form
            key="form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-5 flex flex-col gap-3 sm:flex-row"
          >
            <Field name="email" type="email" placeholder="Email" required />
            <Button variant="accent" magnetic={false} className="shrink-0 justify-center">
              M’inscrire
            </Button>
          </form>
        )}
      </AnimatePresence>
    </div>
  );
}

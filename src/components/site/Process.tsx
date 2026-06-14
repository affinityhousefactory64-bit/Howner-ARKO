"use client";

import { PROCESS } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

/* Illustrations au trait. Règle absolue : la terrasse n'apparaît
   QU'À l'étape finale (pose). Jamais sur le camion ni à la grue. */
const ART: Record<string, React.ReactNode> = {
  "01": (
    <svg viewBox="0 0 120 80" className="h-full w-full" fill="none">
      <rect x="6" y="10" width="108" height="60" stroke="currentColor" strokeWidth="1" opacity="0.25" />
      <path d="M40 52V34l20-10 20 10v18" stroke="currentColor" strokeWidth="1.4" />
      <path d="M40 34h40" stroke="currentColor" strokeWidth="1.4" />
      <rect x="46" y="40" width="10" height="12" stroke="currentColor" strokeWidth="1.2" />
      <path d="M16 70h88" stroke="currentColor" strokeWidth="1.4" />
      <path d="M30 24l30-15 30 15" stroke="var(--color-accent)" strokeWidth="1.4" />
    </svg>
  ),
  // Route : volume SANS terrasse sur la remorque
  "02": (
    <svg viewBox="0 0 120 80" className="h-full w-full" fill="none">
      <rect x="28" y="26" width="54" height="24" stroke="currentColor" strokeWidth="1.4" />
      <path d="M28 34h54" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d="M12 56h96" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 56v-8h10l6 8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="34" cy="60" r="5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="92" cy="60" r="5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M22 50h62" stroke="var(--color-accent)" strokeWidth="1.4" />
    </svg>
  ),
  // Grue : levage du volume SANS terrasse
  "03": (
    <svg viewBox="0 0 120 80" className="h-full w-full" fill="none">
      <path d="M20 72V8h64" stroke="currentColor" strokeWidth="1.4" />
      <path d="M84 8l-8 6h12l-4-6z" fill="var(--color-accent)" opacity="0.0" />
      <path d="M70 8v8" stroke="var(--color-accent)" strokeWidth="1.4" />
      <rect x="56" y="40" width="34" height="20" stroke="currentColor" strokeWidth="1.4" />
      <path d="M70 16l-3 8M70 16l3 8" stroke="currentColor" strokeWidth="1.2" />
      <path d="M70 24v16" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d="M12 72h96" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  // Posée : volume sur pilotis AVEC terrasse
  "04": (
    <svg viewBox="0 0 120 80" className="h-full w-full" fill="none">
      <rect x="26" y="22" width="48" height="28" stroke="currentColor" strokeWidth="1.4" />
      <path d="M74 44h26v6H74" stroke="var(--color-accent)" strokeWidth="1.4" />
      <path d="M26 50v8M74 50v8M50 50v8M100 50v6" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <path d="M14 66h94" stroke="currentColor" strokeWidth="1.4" />
      <rect x="34" y="30" width="10" height="14" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  ),
};

export function Process() {
  return (
    <section id="process" className="bg-canvas py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">Comment ça se passe</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-3xl text-balance kinetic [font-size:var(--text-h1)]">
            De l'atelier à votre terrain, en une pose.
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {PROCESS.map((p) => (
            <StaggerItem key={p.step} className="bg-surface">
              <div className="flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted">{p.step}</span>
                </div>
                <div className="mt-4 h-24 text-ink/80">{ART[p.step]}</div>
                <h3 className="mt-6 text-lg font-medium tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {p.text}
                </p>
                <p className="mt-auto pt-5 font-mono text-[0.7rem] uppercase tracking-wider text-accent">
                  {p.note}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-xs text-muted">
            La terrasse voyage à part et n'est posée qu'une fois la maison
            installée sur ses fondations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

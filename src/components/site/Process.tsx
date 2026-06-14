"use client";

import { PROCESS, PROCESS_CONCLUSION } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

/* Illustrations au trait, sobres. Règle absolue : la terrasse n'apparaît
   QU'À l'étape 3 (la pose). Jamais sur le camion ni en levage. */
const ART: Record<string, React.ReactNode> = {
  "01": (
    <svg viewBox="0 0 160 110" className="h-full w-full" fill="none" aria-hidden>
      <rect x="8" y="12" width="144" height="86" stroke="currentColor" strokeWidth="0.8" opacity="0.25" />
      <path d="M54 74V46l26-13 26 13v28" stroke="currentColor" strokeWidth="1.3" />
      <path d="M54 46h52" stroke="currentColor" strokeWidth="1.3" />
      <rect x="62" y="54" width="12" height="20" stroke="currentColor" strokeWidth="1.1" />
      <path d="M22 92h116" stroke="currentColor" strokeWidth="1.3" />
      <path d="M42 33l38-19 38 19" stroke="var(--color-accent)" strokeWidth="1.3" />
    </svg>
  ),
  // Route : volume SANS terrasse sur la remorque
  "02": (
    <svg viewBox="0 0 160 110" className="h-full w-full" fill="none" aria-hidden>
      <rect x="40" y="36" width="70" height="32" stroke="currentColor" strokeWidth="1.3" />
      <path d="M40 47h70" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
      <path d="M16 78h128" stroke="currentColor" strokeWidth="1.3" />
      <path d="M16 78v-11h13l8 11" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="44" cy="83" r="6.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="122" cy="83" r="6.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M30 68h82" stroke="var(--color-accent)" strokeWidth="1.3" />
    </svg>
  ),
  // La pose : sur fondations, AVEC terrasse (apparaît ici)
  "03": (
    <svg viewBox="0 0 160 110" className="h-full w-full" fill="none" aria-hidden>
      <path d="M16 96V16h58" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
      <path d="M58 16v8" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
      <rect x="40" y="40" width="58" height="32" stroke="currentColor" strokeWidth="1.3" />
      <path d="M98 64h36v8H98" stroke="var(--color-accent)" strokeWidth="1.3" />
      <path d="M40 72v10M98 72v10M69 72v10M134 72v8" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
      <path d="M20 90h124" stroke="currentColor" strokeWidth="1.3" />
      <rect x="50" y="50" width="12" height="16" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  ),
};

export function Process() {
  return (
    <section id="process" className="bg-canvas py-24 md:py-36">
      <div className="container-page">
        <Reveal>
          <div className="rule flex items-baseline justify-between pt-5">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              004 — Le parcours
            </span>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              En une pose
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="editorial mt-12 max-w-4xl text-balance text-[2.4rem] leading-[1.02] text-ink md:mt-16 md:text-[4.4rem]">
            De l'atelier à votre terrain, en une pose.
          </h2>
        </Reveal>

        <Stagger className="mt-16 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-10">
          {PROCESS.map((p) => (
            <StaggerItem key={p.step}>
              <div className="flex h-full flex-col">
                <span className="font-mono text-sm text-muted">{p.step}</span>
                <div className="mt-5 aspect-[16/11] w-full border border-line bg-surface text-ink/75">
                  <div className="flex h-full w-full items-center justify-center p-8">
                    {ART[p.step]}
                  </div>
                </div>
                <h3 className="editorial mt-7 text-2xl text-ink">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
                <p className="mt-auto pt-5 font-mono text-[0.7rem] uppercase tracking-wider text-accent">
                  {p.note}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="editorial mt-20 max-w-3xl text-balance text-2xl leading-snug text-ink md:mt-28 md:text-4xl">
            {PROCESS_CONCLUSION}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-md font-mono text-[0.7rem] leading-relaxed text-muted">
            La terrasse voyage à part et n'est posée qu'une fois la maison
            installée sur ses fondations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

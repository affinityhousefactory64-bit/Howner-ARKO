"use client";

import Image from "next/image";
import { PROCESS, PROCESS_CONCLUSION } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

/* Parcours sobre : frise typographique des étapes + une seule image,
   la maison sur son terrain. Aucune imagerie de transport ni de levage —
   on installe une maison d'architecte, on ne largue pas une boîte. */
export function Process() {
  return (
    <section id="process" className="bg-canvas py-24 md:py-36">
      <div className="container-page">
        <Reveal>
          <div className="rule flex items-baseline justify-between pt-5">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              003 — Le parcours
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

        {/* Frise typographique — les trois temps */}
        <Stagger className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-12">
          {PROCESS.map((p) => (
            <StaggerItem key={p.step}>
              <div className="flex h-full flex-col border-t border-line pt-6">
                <span className="editorial text-[3rem] leading-none text-ink/20 md:text-[4rem]">
                  {p.step}
                </span>
                <h3 className="editorial mt-5 text-2xl text-ink">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
                <p className="mt-auto pt-6 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                  {p.note}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* La seule image : la maison sur son terrain */}
        <div className="mt-20 grid items-center gap-10 md:mt-28 md:grid-cols-[1fr_1fr] md:gap-16">
          <Reveal>
            <figure className="group">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-surface">
                <Image
                  src="/assets/arko/exterior/arko-forest.jpg"
                  alt="L'ARKO installée sur son terrain, dans une clairière boisée"
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-canvas/85 [text-shadow:0_1px_12px_rgba(10,9,7,0.5)]">
                  Sur votre terrain
                </span>
              </div>
              <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                Pays Basque — la maison posée, terrasse installée
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="editorial text-balance text-2xl leading-snug text-ink md:text-4xl">
                {PROCESS_CONCLUSION}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md font-mono text-[0.7rem] leading-relaxed text-muted">
                La terrasse voyage à part et n'est posée qu'une fois la maison
                installée sur ses fondations.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

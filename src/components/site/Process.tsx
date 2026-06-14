"use client";

import Image from "next/image";
import { PROCESS, PROCESS_CONCLUSION, LAND_PREP } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

/* Parcours sobre : frise typographique des étapes + une seule image,
   la maison sur son terrain. Aucune imagerie de transport ni de levage —
   on installe une maison d'architecte, on ne largue pas une boîte. */

/* Schéma au trait du parcours — SVG pur, encre (currentColor) sur argile.
   La pose : grue discrète, élingues fines, maison au centre. */
const SCHEMA: { n: string; label: string; art: React.ReactNode }[] = [
  {
    n: "01",
    label: "L'atelier",
    art: (
      <>
        <path d="M30 70 L110 36 L190 70" />
        <path d="M40 70 L40 128 M180 70 L180 128" />
        <path d="M70 126 L70 92 L150 92 L150 126" />
        <path d="M70 110 L84 126" />
        <line x1="58" y1="128" x2="162" y2="128" />
      </>
    ),
  },
  {
    n: "02",
    label: "Les fondations",
    art: (
      <>
        <line x1="30" y1="64" x2="190" y2="64" />
        <path d="M48 50 L48 64 M172 50 L172 64 M48 50 L172 50" />
        <line x1="70" y1="64" x2="70" y2="124" />
        <path d="M62 78 L78 84 M62 90 L78 96 M62 102 L78 108" />
        <line x1="110" y1="64" x2="110" y2="124" />
        <path d="M102 78 L118 84 M102 90 L118 96 M102 102 L118 108" />
        <line x1="150" y1="64" x2="150" y2="124" />
        <path d="M142 78 L158 84 M142 90 L158 96 M142 102 L158 108" />
      </>
    ),
  },
  {
    n: "03",
    label: "La route",
    art: (
      <>
        <path d="M64 86 L64 52 L156 52 L156 86" />
        <line x1="64" y1="52" x2="156" y2="52" />
        <line x1="46" y1="86" x2="182" y2="86" />
        <path d="M182 86 L200 86 L200 70 L189 70" />
        <circle cx="80" cy="100" r="10" />
        <circle cx="150" cy="100" r="10" />
        <circle cx="190" cy="100" r="8" />
        <path d="M18 60 L44 60 M14 74 L42 74 M20 88 L40 88" strokeWidth={1.5} />
      </>
    ),
  },
  {
    n: "04",
    label: "La pose",
    art: (
      <>
        <path d="M110 18 L110 44" strokeWidth={1.5} />
        <path d="M110 44 L74 76 M110 44 L146 76" strokeWidth={1.5} />
        <path d="M68 110 L68 76 L152 76 L152 110" />
        <line x1="68" y1="76" x2="152" y2="76" />
        <path d="M68 96 L82 110" />
        <line x1="58" y1="120" x2="162" y2="120" />
        <path d="M86 120 L86 132 M134 120 L134 132" />
        <path d="M176 70 L176 104 M170 98 L176 106 L182 98" strokeWidth={1.5} />
      </>
    ),
  },
];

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
        <Stagger className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-24 lg:grid-cols-5">
          {PROCESS.map((p) => (
            <StaggerItem key={p.step}>
              <div className="flex h-full flex-col border-t border-line pt-5">
                <span className="editorial text-[2.5rem] leading-none text-ink/20 md:text-[3rem]">
                  {p.step}
                </span>
                <h3 className="editorial mt-4 text-xl text-ink">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Schéma au trait — encre sur argile, 4 temps physiques (responsive 2×2) */}
        <Reveal>
          <div className="mt-14 border-t border-line pt-10 md:mt-16">
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 text-ink lg:grid-cols-4">
              {SCHEMA.map((s) => (
                <div key={s.n} className="flex flex-col items-center text-center">
                  <svg
                    viewBox="0 0 220 150"
                    className="h-24 w-full max-w-[200px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {s.art}
                  </svg>
                  <span className="mt-4 font-mono text-[0.7rem] tracking-[0.2em] text-muted">
                    {s.n}
                  </span>
                  <span className="mt-1 font-mono text-[0.78rem] uppercase tracking-[0.12em] text-ink">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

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

        {/* Préparer votre terrain — relié à l'outil terrain */}
        <div className="mt-20 border-t border-line pt-10 md:mt-28 md:pt-14">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="editorial text-2xl text-ink md:text-3xl">
                Préparer votre terrain
              </h3>
              <a
                href="#terrain"
                className="group font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent"
              >
                Tester mon terrain{" "}
                <span className="inline-block transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              Quelques préparatifs côté parcelle, qu'on évalue avec vous — rien
              d'imprévu, rien de caché.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {LAND_PREP.map((it) => (
              <StaggerItem key={it.k}>
                <div className="flex h-full flex-col border-t border-line pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-medium text-ink">{it.k}</p>
                    <span className="shrink-0 font-mono text-[0.7rem] text-accent">
                      {it.v}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{it.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

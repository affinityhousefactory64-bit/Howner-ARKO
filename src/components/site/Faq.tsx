"use client";

import { useId, useState } from "react";
import { FAQ } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag } from "@/components/ui/SectionTag";
import { cn } from "@/lib/cn";

/* SCÈNE — FAQ.
   Accordéon contrôlé, hauteur animée en grid-rows (0fr → 1fr) : transition
   fluide sans saut de layout. Un seul panneau ouvert. a11y : button +
   aria-expanded/controls. reduced-motion : ouverture instantanée (CSS global). */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="bg-canvas py-24 md:py-36">
      <div className="container-page">
        <Reveal>
          <SectionTag n="015" label="Questions" meta="L'essentiel" />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="editorial mt-12 max-w-3xl text-balance text-[2.4rem] leading-[1.02] text-ink md:mt-16 md:text-[4rem]">
            Les réponses, franches.
          </h2>
        </Reveal>

        <div className="mt-14 md:mt-20">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            const btnId = `${baseId}-btn-${i}`;
            return (
              <Reveal key={item.q} delay={i * 0.04}>
                <div className="border-b border-line">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-baseline justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-[1.15rem] font-medium tracking-tight text-ink md:text-[1.4rem]">
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "mt-1 shrink-0 font-mono text-xl text-muted transition-transform duration-300",
                        isOpen ? "rotate-45 text-accent" : "",
                      )}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-6 text-[0.98rem] leading-relaxed text-muted">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

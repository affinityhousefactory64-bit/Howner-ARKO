"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONFIG, BRAND } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Arrow } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type View = "exterieur" | "cuisine" | "chambre" | "interieur";

export function Configurator() {
  const [cladding, setCladding] = useState<string>(CONFIG.cladding[0].id);
  const [facade, setFacade] = useState<string>(CONFIG.kitchen[0].id);
  const [bar, setBar] = useState<string>(CONFIG.bar[0].id);
  const [bedroom, setBedroom] = useState<string>(CONFIG.bedroom[0].id);
  const [interior, setInterior] = useState<string>(CONFIG.interior[0].id);
  const [view, setView] = useState<View>("exterieur");

  const claddingObj = CONFIG.cladding.find((c) => c.id === cladding)!;
  const bedroomObj = CONFIG.bedroom.find((c) => c.id === bedroom)!;
  const interiorObj = CONFIG.interior.find((c) => c.id === interior)!;

  const interiorPreview = useMemo(() => {
    switch (view) {
      case "cuisine":
        return {
          src: "/assets/arko/interior/kitchen.jpg",
          alt: "ARKO — cuisine îlot",
          filter:
            facade === "clair"
              ? "brightness(1.16) contrast(0.93) saturate(0.92)"
              : "none",
          caption: `Îlot façade ${facade === "clair" ? "claire" : "foncée"} · ${bar === "avec" ? "avec barre" : "sans barre"}`,
        };
      case "chambre":
        return {
          src: "/assets/arko/interior/bedroom.jpg",
          alt: "ARKO — la chambre",
          filter: bedroomObj.filter,
          caption: `Chambre · ${bedroomObj.label.toLowerCase()}`,
        };
      case "interieur":
        return {
          src: "/assets/arko/interior/kitchen.jpg",
          alt: "ARKO — ambiance intérieure",
          filter: interiorObj.filter,
          caption:
            interior === "bois" ? "Parois bois clair" : "Parois ton clair",
        };
      default:
        return null;
    }
  }, [view, facade, bar, bedroomObj, interior, interiorObj]);

  const caption =
    view === "exterieur"
      ? `Bardage ${claddingObj.label.toLowerCase()}`
      : interiorPreview!.caption;
  const previewKey = `${view}-${cladding}-${facade}-${bedroom}-${interior}`;

  return (
    <section id="configurer" className="bg-surface py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">Configurer</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-3xl text-balance kinetic [font-size:var(--text-h1)]">
            Faites-en la vôtre.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-md text-muted">
            Chaque choix change l'aperçu en direct. Les baies et le volume
            restent fidèles à l'ARKO.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* APERÇU dynamique */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-canvas">
              {/* fond studio léger */}
              <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_15%,#ffffff_0%,#f1efe9_100%)]" />
              <AnimatePresence mode="wait">
                {view === "exterieur" ? (
                  <motion.div
                    key={previewKey}
                    initial={{ opacity: 0, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-6 md:inset-10"
                  >
                    {/* Maison de base */}
                    <Image
                      src="/assets/arko/exterior/arko-cutout.png"
                      alt={`ARKO — bardage ${claddingObj.label}`}
                      fill
                      sizes="(max-width: 1024px) 80vw, 45vw"
                      className="object-contain"
                    />
                    {/* Teinte (luminance préservée) */}
                    {claddingObj.tint && (
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundColor: claddingObj.tint,
                          mixBlendMode: "color",
                          WebkitMaskImage:
                            "url(/assets/arko/exterior/arko-cutout.png)",
                          maskImage:
                            "url(/assets/arko/exterior/arko-cutout.png)",
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                        }}
                      />
                    )}
                    {/* Éclaircissement pour les teintes claires */}
                    {claddingObj.lift > 0 && (
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundColor: "#ffffff",
                          opacity: claddingObj.lift,
                          mixBlendMode: "soft-light",
                          WebkitMaskImage:
                            "url(/assets/arko/exterior/arko-cutout.png)",
                          maskImage:
                            "url(/assets/arko/exterior/arko-cutout.png)",
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                        }}
                      />
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key={previewKey}
                    initial={{ opacity: 0, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={interiorPreview!.src}
                      alt={interiorPreview!.alt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 55vw"
                      className="object-cover"
                      style={{ filter: interiorPreview!.filter }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute bottom-3 left-3 z-10 rounded-full bg-canvas/90 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink backdrop-blur">
                {caption}
              </div>
            </div>

            {/* onglets de vue */}
            <div className="mt-3 flex flex-wrap gap-2">
              {(
                [
                  ["exterieur", "Extérieur"],
                  ["cuisine", "Cuisine"],
                  ["chambre", "Chambre"],
                  ["interieur", "Intérieur"],
                ] as [View, string][]
              ).map(([v, label]) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs transition-colors",
                    view === v
                      ? "bg-ink text-canvas"
                      : "border border-line text-muted hover:text-ink",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* CONTRÔLES */}
          <div className="flex flex-col gap-9">
            <Group label="Bardage">
              <div className="flex flex-wrap gap-2.5">
                {CONFIG.cladding.map((c) => (
                  <Swatch
                    key={c.id}
                    active={cladding === c.id}
                    hex={c.hex}
                    label={c.label}
                    onClick={() => {
                      setCladding(c.id);
                      setView("exterieur");
                    }}
                  />
                ))}
              </div>
            </Group>

            <Group label="Cuisine — îlot">
              <div className="flex flex-col gap-2.5">
                <Chips
                  options={CONFIG.kitchen}
                  value={facade}
                  onChange={(v) => {
                    setFacade(v);
                    setView("cuisine");
                  }}
                />
                <Chips
                  options={CONFIG.bar}
                  value={bar}
                  onChange={(v) => {
                    setBar(v);
                    setView("cuisine");
                  }}
                />
              </div>
            </Group>

            <Group label="Chambre — coloris">
              <Chips
                options={CONFIG.bedroom}
                value={bedroom}
                onChange={(v) => {
                  setBedroom(v);
                  setView("chambre");
                }}
              />
            </Group>

            <Group label="Intérieur">
              <Chips
                options={CONFIG.interior}
                value={interior}
                onChange={(v) => {
                  setInterior(v);
                  setView("interieur");
                }}
              />
            </Group>

            <Group label="Inclus, non modifiables">
              <div className="flex flex-wrap gap-2.5">
                <Locked label="Baies toute hauteur" />
                <Locked label="Angle vitré en retrait" />
                <Locked label={`Volume ${BRAND.footprint}`} />
              </div>
            </Group>

            <div className="mt-2 rounded-2xl border border-line bg-canvas p-6">
              <p className="font-mono text-xs text-muted">Votre configuration</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                ARKO {BRAND.area} · bardage {claddingObj.label.toLowerCase()} ·
                îlot façade {facade === "clair" ? "claire" : "foncée"} (
                {bar === "avec" ? "avec" : "sans"} barre) · chambre{" "}
                {bedroomObj.label.toLowerCase()} ·{" "}
                {interior === "bois" ? "parois bois" : "parois claires"}
              </p>
              <Button href="#reserver" variant="accent" className="mt-5">
                Réserver cette configuration
                <Arrow />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Group({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line pt-5">
      <p className="eyebrow mb-3">{label}</p>
      {children}
    </div>
  );
}

function Swatch({
  active,
  hex,
  label,
  onClick,
}: {
  active: boolean;
  hex: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 text-sm transition-all",
        active
          ? "border-accent bg-accent/5 text-ink"
          : "border-line text-muted hover:border-ink/30 hover:text-ink",
      )}
    >
      <span
        className={cn(
          "h-6 w-6 rounded-full ring-1 ring-inset ring-black/10 transition-transform",
          active && "scale-105",
        )}
        style={{ backgroundColor: hex }}
      />
      {label}
    </button>
  );
}

function Chips<T extends { id: string; label: string }>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "rounded-full border px-4 py-2 text-sm transition-all",
            value === o.id
              ? "border-accent bg-accent/5 text-ink"
              : "border-line text-muted hover:border-ink/30 hover:text-ink",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Locked({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2 text-sm text-muted">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="5" y="11" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      {label}
    </span>
  );
}

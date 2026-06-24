"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/* Compte à rebours Série 01 — HONNÊTE : ne s'affiche que si une échéance
   réelle (ISO via env) est fournie. Sinon → statut « ouverte » + point braise.
   Aucune date inventée. SSR-safe : valeur calculée après montage. */
const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({
  deadline,
  prefix = "Série 01",
  className,
}: {
  deadline: string | null;
  prefix?: string;
  className?: string;
}) {
  const valid =
    !!deadline && !Number.isNaN(new Date(deadline).getTime());
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    if (!valid || !deadline) return;
    const tick = () => setMs(new Date(deadline).getTime() - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline, valid]);

  const open = !valid || (ms !== null && ms <= 0);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted",
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        {open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
        )}
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      {open ? (
        <span>
          <span className="text-ink">{prefix}</span> — ouverte
        </span>
      ) : ms === null ? (
        <span>
          <span className="text-ink">{prefix}</span> — clôture à venir
        </span>
      ) : (
        <span className="tabular-nums">
          <span className="text-ink">{prefix}</span> — clôture dans{" "}
          {Math.floor(ms / 86400000)}j {pad(Math.floor(ms / 3600000) % 24)}:
          {pad(Math.floor(ms / 60000) % 60)}:{pad(Math.floor(ms / 1000) % 60)}
        </span>
      )}
    </span>
  );
}

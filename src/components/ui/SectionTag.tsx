import { cn } from "@/lib/cn";

/* Repère de section « dessin d'architecte » : filet + numéro continu 001…
   + libellé, méta optionnelle à droite. Pur présentationnel (RSC). */
export function SectionTag({
  n,
  label,
  meta,
  className,
}: {
  n: string;
  label: string;
  meta?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rule flex items-baseline justify-between gap-4 pt-5",
        className,
      )}
    >
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
        <span className="text-ink">{n}</span> — {label}
      </span>
      {meta ? (
        <span className="shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
          {meta}
        </span>
      ) : null}
    </div>
  );
}

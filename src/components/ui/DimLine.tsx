import { cn } from "@/lib/cn";

/* Ligne de cote d'architecte : trait fin à embouts, libellé centré
   (ex. « 11,10 m »). Décoratif (aria-hidden). Hérite la couleur via
   currentColor — poser une classe text-* sur le parent. */
export function DimLine({
  label,
  orientation = "h",
  className,
}: {
  label: string;
  orientation?: "h" | "v";
  className?: string;
}) {
  if (orientation === "v") {
    return (
      <div
        aria-hidden
        className={cn(
          "flex flex-col items-center gap-2 text-muted",
          className,
        )}
      >
        <span className="h-px w-2.5 shrink-0 bg-current" />
        <span className="w-px flex-1 bg-current/45" />
        <span
          className="whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.18em] [writing-mode:vertical-rl]"
        >
          {label}
        </span>
        <span className="w-px flex-1 bg-current/45" />
        <span className="h-px w-2.5 shrink-0 bg-current" />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn("flex items-center gap-2.5 text-muted", className)}
    >
      <span className="h-2.5 w-px shrink-0 bg-current" />
      <span className="h-px flex-1 bg-current/45" />
      <span className="whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.18em]">
        {label}
      </span>
      <span className="h-px flex-1 bg-current/45" />
      <span className="h-2.5 w-px shrink-0 bg-current" />
    </div>
  );
}

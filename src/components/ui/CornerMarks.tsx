import { cn } from "@/lib/cn";

/* Repères de coin (registration marks) façon plan d'architecte :
   4 équerres fines aux angles d'un conteneur `relative`. Décoratif,
   pointer-events-none, hérite la couleur via currentColor. */
export function CornerMarks({
  className,
  size = 14,
  inset = 8,
}: {
  className?: string;
  size?: number;
  inset?: number;
}) {
  const s = `${size}px`;
  const p = `${inset}px`;
  const base = "absolute border-current text-muted";
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 z-10",
        className,
      )}
    >
      <span
        className={cn(base, "border-l border-t")}
        style={{ left: p, top: p, width: s, height: s }}
      />
      <span
        className={cn(base, "border-r border-t")}
        style={{ right: p, top: p, width: s, height: s }}
      />
      <span
        className={cn(base, "border-l border-b")}
        style={{ left: p, bottom: p, width: s, height: s }}
      />
      <span
        className={cn(base, "border-r border-b")}
        style={{ right: p, bottom: p, width: s, height: s }}
      />
    </div>
  );
}

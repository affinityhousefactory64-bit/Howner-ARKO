import Link from "next/link";

/* Coquille des pages légales — même DA, sobre, lisible. */
export function LegalShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-canvas">
      <div className="container-page py-24 md:py-32">
        <Link
          href="/"
          className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
        >
          ← HOWNER · ARKO
        </Link>
        <h1 className="editorial mt-10 text-balance text-[2.4rem] leading-[1.05] text-ink md:text-[3.6rem]">
          {title}
        </h1>
        {intro ? (
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
            {intro}
          </p>
        ) : null}
        <div className="mt-12 max-w-2xl space-y-8 text-sm leading-relaxed text-ink/80">
          {children}
        </div>
      </div>
    </main>
  );
}

export function LegalBlock({
  h,
  children,
}: {
  h: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted">
        {h}
      </h2>
      <div className="mt-3 space-y-2">{children}</div>
    </section>
  );
}

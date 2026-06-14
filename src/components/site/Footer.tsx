import { BRAND, NAV } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-canvas">
      <div className="container-page">
        {/* Carte de fin — écho de la carte cinématique (Phase 3) */}
        <div className="flex flex-col items-start gap-6 border-t border-line py-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kinetic [font-size:var(--text-h2)]">
              {BRAND.model} — {BRAND.series}
            </p>
            <p className="mt-2 font-mono text-sm text-muted">
              12 exemplaires numérotés · {BRAND.baseline}
            </p>
          </div>
          <a
            href="#reserver"
            className="group inline-flex items-center gap-2 text-sm font-medium text-accent"
          >
            Réserver le vôtre
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-0.5">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="grid gap-8 border-t border-line py-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold tracking-tight">
                {BRAND.maker}
              </span>
              <span className="font-mono text-[0.7rem] tracking-[0.2em] text-muted">
                / {BRAND.model}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Une maison compacte d'architecte, conçue avec notre architecte
              intégrée et livrée prête à vivre. Pays Basque — fondée par Puigbo.
            </p>
          </div>

          <nav className="flex flex-col gap-2.5">
            <p className="eyebrow mb-1">Le projet</p>
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {n.label}
              </a>
            ))}
            <a href="#reserver" className="text-sm text-muted transition-colors hover:text-ink">
              Réserver
            </a>
          </nav>

          <nav className="flex flex-col gap-2.5">
            <p className="eyebrow mb-1">Informations</p>
            <a href="#" className="text-sm text-muted transition-colors hover:text-ink">CGV</a>
            <a href="#" className="text-sm text-muted transition-colors hover:text-ink">Mentions légales</a>
            <a href="#" className="text-sm text-muted transition-colors hover:text-ink">Confidentialité</a>
            <a href="#" className="text-sm text-muted transition-colors hover:text-ink">Contact</a>
          </nav>
        </div>

        <p className="border-t border-line py-6 text-center font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted/70">
          HOWNER · ARKO · Série 01 · Pays Basque — Conçu avec notre architecte
          intégrée
        </p>

        <div className="flex flex-col gap-3 border-t border-line py-7 text-xs text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.maker}. Tous droits réservés.</p>
          <p className="font-mono">Renders d'intention — visuels non contractuels.</p>
        </div>
      </div>
    </footer>
  );
}

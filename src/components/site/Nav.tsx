"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV, BRAND } from "@/lib/site";
import { Button, Arrow } from "@/components/ui/Button";
import { Gauge } from "@/components/ui/Gauge";
import { cn } from "@/lib/cn";

export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-line bg-canvas/80 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link href="#top" className="flex items-baseline gap-2" aria-label="HOWNER — accueil">
          <span className="text-lg font-semibold tracking-tight">
            {BRAND.maker}
          </span>
          <span className="font-mono text-[0.7rem] tracking-[0.2em] text-muted">
            / {BRAND.model}
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="group relative text-sm text-ink/70 transition-colors hover:text-ink"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Gauge
            reserved={BRAND.reserved}
            total={BRAND.total}
            variant="mini"
            className="hidden sm:flex"
          />
          <Button href="#reserver" variant="accent" className="px-5 py-2.5 text-sm">
            Réserver
            <Arrow />
          </Button>
        </div>
      </nav>
    </header>
  );
}

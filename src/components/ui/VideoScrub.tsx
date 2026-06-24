"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { useVisible } from "@/components/arko3d/useVisible";
import { prefersReducedMotion } from "@/lib/motion";

/* ============================================================
   VideoScrub — la position de scroll pilote video.currentTime
   (lerp doux en rAF). Pour le contenu photoréaliste (fond forêt),
   la vidéo bat les frames canvas de ~18× en poids à rendu égal.
   Desktop pointeur-fin uniquement ; mobile / reduced-motion =
   poster statique. Section haute (heightVh) + intérieur sticky.
   `overlay(progress)` permet d'habiller (légendes, repères).
   ============================================================ */
export function VideoScrub({
  src,
  poster,
  alt,
  heightVh = 300,
  fit = "cover",
  className,
  innerClassName,
  overlay,
}: {
  src: string;
  poster: string;
  alt: string;
  heightVh?: number;
  fit?: "cover" | "contain";
  className?: string;
  innerClassName?: string;
  overlay?: (progress: number) => ReactNode;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { ref: nearRef, visible: near } = useVisible<HTMLDivElement>("120%");
  const [scrub, setScrub] = useState(false);
  const [progress, setProgress] = useState(0);

  // Scrub seulement sur desktop pointeur fin, hors reduced-motion.
  useEffect(() => {
    const fine = window.matchMedia(
      "(min-width: 769px) and (pointer: fine)",
    ).matches;
    // Lecture d'une media-query au montage : setState post-montage requis.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setScrub(fine && !prefersReducedMotion());
  }, []);

  // Boucle rAF : scroll → currentTime (lerp), pendant que la section est proche.
  useEffect(() => {
    if (!scrub || !near) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    video.pause();
    let raf = 0;
    let cur = 0;
    const tick = () => {
      const total = section.offsetHeight - window.innerHeight;
      const top = section.getBoundingClientRect().top;
      const scrolled = Math.min(Math.max(-top, 0), Math.max(total, 1));
      const p = total > 0 ? scrolled / total : 0;
      setProgress(p);
      const dur = video.duration;
      if (dur && !Number.isNaN(dur) && video.readyState >= 2) {
        const target = p * dur;
        cur += (target - cur) * 0.15;
        if (Math.abs(target - cur) < 0.02) cur = target;
        try {
          video.currentTime = cur;
        } catch {}
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scrub, near]);

  const objectFit = fit === "cover" ? "object-cover" : "object-contain";

  return (
    <section
      ref={sectionRef}
      className={className}
      style={scrub ? { height: `${heightVh}vh` } : undefined}
    >
      <div
        ref={nearRef}
        className={
          "sticky top-0 h-[100svh] overflow-hidden " + (innerClassName ?? "")
        }
      >
        <div className="relative h-full w-full">
          {scrub && near ? (
            <video
              ref={videoRef}
              className={"absolute inset-0 h-full w-full " + objectFit}
              muted
              playsInline
              preload="auto"
              poster={poster}
            >
              <source src={src} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={poster}
              alt={alt}
              fill
              sizes="100vw"
              className={objectFit}
            />
          )}
          {overlay?.(progress)}
        </div>
      </div>
    </section>
  );
}

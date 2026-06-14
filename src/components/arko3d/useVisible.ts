"use client";

import { useEffect, useRef, useState } from "react";

/* Vrai quand l'élément est (presque) à l'écran. Sert à mettre en pause
   le rendu WebGL des Canvas hors-vue (perf / batterie). */
export function useVisible<T extends HTMLElement>(rootMargin = "250px") {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return { ref, visible };
}

"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/**
 * Plays its children's entrance once, when the block scrolls into view. It
 * only sets data-phase ("armed", then "playing"); the styles in globals.css
 * do the rest. With no script or with reduced motion there is no phase, and
 * everything shows its finished state.
 */
export function PlayOnce({
  threshold = 0.35,
  ...props
}: ComponentProps<"div"> & { threshold?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.dataset.phase = "armed";
    const views = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.phase = "playing";
        views.disconnect();
      },
      { threshold },
    );
    views.observe(el);
    return () => views.disconnect();
  }, [threshold]);

  return <div ref={ref} {...props} />;
}

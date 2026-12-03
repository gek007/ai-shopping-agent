"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  "Searching Walmart for “wireless headphones”",
  "Reading 12 results",
  "Opening 3 product pages",
  "Comparing battery life and reviews",
  "3 picks ready",
];

/** The agent's step log, typed out one line at a time. Decorative: the same
    story is told in words further down the page. */
export function StepTicker() {
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let step = 0;
    let shown = 0;
    let timer = 0;

    const type = () => {
      const text = STEPS[step];
      shown += 1;
      line.textContent = text.slice(0, shown);
      if (shown < text.length) {
        timer = window.setTimeout(type, 26 + (shown % 5) * 7);
        return;
      }
      timer = window.setTimeout(
        () => {
          step = (step + 1) % STEPS.length;
          shown = 0;
          type();
        },
        step === STEPS.length - 1 ? 3200 : 1500,
      );
    };

    // Start once the headline has landed.
    line.textContent = "";
    timer = window.setTimeout(type, 1900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <p
      aria-hidden
      className="nav-glass flex max-w-full items-center gap-3 self-start rounded-full py-2.5 pl-4 pr-5 text-sm text-porcelain/90 lg:self-auto"
    >
      <span className="pulse-dot size-2 shrink-0 rounded-full bg-neon shadow-[0_0_10px_2px_rgb(255_74_28/0.8)]" />
      <span className="truncate">
        <span ref={lineRef}>{STEPS[0]}</span>
        <span className="caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-hot" />
      </span>
    </p>
  );
}

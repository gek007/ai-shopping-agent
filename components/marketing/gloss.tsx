"use client";

import type { ComponentProps } from "react";

/** A black lacquer panel. Its highlight follows the pointer across it. */
export function Gloss({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={`gloss ${className}`}
      onPointerMove={(event) => {
        const panel = event.currentTarget;
        const box = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", `${event.clientX - box.left}px`);
        panel.style.setProperty("--my", `${event.clientY - box.top}px`);
      }}
    />
  );
}

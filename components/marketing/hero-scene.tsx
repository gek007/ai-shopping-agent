"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";

export type HeroArt = {
  /** Background plate. */
  plate: StaticImageData;
  /** Cut-out subject with transparency, drawn over the plate. */
  subject: StaticImageData;
  /** Where the agent's light sits and how wide it glows, in % of the frame. */
  glow: { x: number; y: number; size: number };
};

type Disc = {
  x: number;
  y: number;
  r: number;
  depth: number;
  alpha: number;
  tint: number;
  vx: number;
  vy: number;
  phase: number;
  rate: number;
};

const TINTS: readonly (readonly [number, number, number])[] = [
  [255, 61, 46],
  [255, 138, 61],
  [255, 196, 128],
];

/** Small seeded generator, so the lights sit in the same places on every visit. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One out-of-focus light: an even disc with a brighter rim, like a lens renders it. */
function makeSprite([r, g, b]: readonly [number, number, number]) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const half = size / 2;
  const fill = ctx.createRadialGradient(half, half, 0, half, half, half);
  fill.addColorStop(0, `rgba(${r},${g},${b},0.5)`);
  fill.addColorStop(0.74, `rgba(${r},${g},${b},0.58)`);
  fill.addColorStop(0.87, `rgba(${r},${g},${b},0.92)`);
  fill.addColorStop(0.94, `rgba(${r},${g},${b},0.4)`);
  fill.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

export function HeroScene({ art }: { art: HeroArt }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const subjectRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    const sprites = TINTS.map(makeSprite);
    const random = seeded(20261203);

    let discs: Disc[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frameId = 0;
    let last = 0;
    let running = false;
    let onScreen = true;
    const target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    const scatter = () => {
      const narrow = width < 720;
      const count = narrow ? 9 : 17;
      discs = Array.from({ length: count }, (_, i) => {
        const depth = 0.25 + random() * 0.75;
        return {
          // Keep most lights on the open side of the frame, away from the face.
          x: -0.08 + random() * (narrow ? 1.16 : 0.7),
          y: -0.05 + random() * 1.1,
          r: (0.03 + random() * 0.085) * (0.55 + depth * 0.7),
          depth,
          alpha: 0.05 + random() * 0.15,
          tint: i % 5 === 4 ? 2 : i % 2,
          vx: -(0.002 + random() * 0.007) * depth,
          vy: (random() - 0.5) * 0.002,
          phase: random() * Math.PI * 2,
          rate: 0.25 + random() * 0.6,
        };
      });
    };

    const paint = (time: number, dt: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      const unit = Math.min(height, width * 1.1);
      for (const disc of discs) {
        disc.x += disc.vx * dt;
        disc.y += disc.vy * dt;
        if (disc.x < -0.3) disc.x = 1.15;
        if (disc.y < -0.3) disc.y = 1.2;
        if (disc.y > 1.3) disc.y = -0.2;
        const radius = disc.r * unit;
        const px = disc.x * width + eased.x * 44 * disc.depth;
        const py = disc.y * height + eased.y * 28 * disc.depth;
        const flicker = 0.78 + 0.22 * Math.sin(time * 0.001 * disc.rate + disc.phase);
        ctx.globalAlpha = disc.alpha * flicker;
        ctx.drawImage(sprites[disc.tint], px - radius, py - radius, radius * 2, radius * 2);
      }
      ctx.globalAlpha = 1;
    };

    const place = () => {
      // The plate drifts against the pointer and the subject with it,
      // which is what gives the picture its depth.
      const plate = plateRef.current;
      const subject = subjectRef.current;
      if (plate) {
        plate.style.transform = `translate3d(${(eased.x * -9).toFixed(2)}px, ${(eased.y * -6).toFixed(2)}px, 0)`;
      }
      if (subject) {
        subject.style.transform = `translate3d(${(eased.x * 13).toFixed(2)}px, ${(eased.y * 7).toFixed(2)}px, 0)`;
      }
    };

    const frame = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;
      if (!fine.matches) {
        // No pointer to follow on touch screens: sway slowly instead.
        target.x = Math.sin(time * 0.00021) * 0.7;
        target.y = Math.cos(time * 0.00016) * 0.5;
      }
      const follow = Math.min(1, dt * 2.6);
      eased.x += (target.x - eased.x) * follow;
      eased.y += (target.y - eased.y) * follow;
      place();
      paint(time, dt);
      frameId = requestAnimationFrame(frame);
    };

    const sync = () => {
      const shouldRun = onScreen && !document.hidden && !reduce.matches;
      if (shouldRun && !running) {
        running = true;
        last = performance.now();
        frameId = requestAnimationFrame(frame);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(frameId);
      }
      if (reduce.matches) {
        eased.x = 0;
        eased.y = 0;
        place();
        paint(0, 0);
      }
    };

    const resize = () => {
      const rect = root.getBoundingClientRect();
      const wasNarrow = width < 720;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (discs.length === 0 || wasNarrow !== width < 720) scatter();
      if (!running) paint(0, 0);
    };

    const onPointer = (event: PointerEvent) => {
      if (!fine.matches) return;
      const rect = root.getBoundingClientRect();
      if (rect.bottom < 0) return;
      target.x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(root);
    const views = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    views.observe(root);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    resize();
    sync();

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="hero-backdrop absolute inset-0 -z-10">
      <div className="hero-stage">
        <div className="hero-breathe">
          <div ref={plateRef} className="hero-layer">
            <Image
              src={art.plate}
              alt=""
              fill
              preload
              placeholder="blur"
              sizes="(max-aspect-ratio: 3/4) 96svh, (min-aspect-ratio: 16/9) 100vw, 177svh"
              className="object-cover"
            />
          </div>
          <div ref={subjectRef} className="hero-layer">
            <Image
              src={art.subject}
              alt=""
              fill
              preload
              sizes="(max-aspect-ratio: 3/4) 96svh, (min-aspect-ratio: 16/9) 100vw, 177svh"
              className="hero-still object-cover"
            />
            <span
              className="hero-glow"
              style={{
                left: `${art.glow.x}%`,
                top: `${art.glow.y}%`,
                width: `${art.glow.size}%`,
              }}
            />
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} className="hero-bokeh" />
      <div className="hero-scrim" />
    </div>
  );
}

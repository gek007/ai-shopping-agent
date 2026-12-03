import Link from "next/link";
import type { CSSProperties } from "react";
import { siteConfig } from "@/lib/site";
import agent from "@/public/hero/agent.png";
import plate from "@/public/hero/plate.jpg";
import { HeroScene, type HeroArt } from "./hero-scene";
import { StepTicker } from "./step-ticker";
import { WaitlistButton } from "./waitlist-button";

/**
 * The hero picture is two layers of the same 16:9 frame, so they can move
 * against each other: the backdrop, and the android cut out on transparency.
 * To change the picture, replace both files in public/hero and move the glow.
 */
const art: HeroArt = {
  plate,
  subject: agent,
  // Centre of the android’s lens, in % of the frame.
  glow: { x: 67.2, y: 49.9, size: 9 },
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="hero">
      <HeroScene art={art} />

      <div className="relative mx-auto flex min-h-[inherit] w-full max-w-[84rem] flex-col justify-end px-5 pb-8 pt-32 sm:px-8 lg:px-12 lg:pb-12">
        {/* The agent's line carries the weight. Yours is the light one. */}
        <h1 className="duet whitespace-nowrap text-[14.4vw] sm:text-[9.4vw] lg:text-[clamp(3.5rem,7.1vw,7.75rem)]">
          <span className="rise duet-a" style={delay(250)}>
            <span>It shops.</span>
          </span>{" "}
          <span className="rise duet-b" style={delay(380)}>
            <span>You watch.</span>
          </span>
        </h1>

        <p
          className="fade-up mt-7 max-w-[30rem] text-lg leading-relaxed text-porcelain/85 lg:mt-9"
          style={delay(800)}
        >
          Tell {siteConfig.name} what you need. It searches Walmart in a live
          browser beside your chat, compares the options, and brings back its
          picks with links to buy them yourself.
        </p>

        <div
          className="fade-up mt-8 flex flex-col gap-7 lg:mt-10 lg:flex-row lg:items-center lg:justify-between"
          style={delay(950)}
        >
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <WaitlistButton />
            <Link
              href="/#demo"
              className="font-medium text-porcelain underline decoration-porcelain/35 underline-offset-[6px] transition-colors hover:decoration-hot"
            >
              See an example run
            </Link>
          </div>
          <StepTicker />
        </div>
      </div>
    </section>
  );
}

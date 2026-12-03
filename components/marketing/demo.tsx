import Image, { type StaticImageData } from "next/image";
import result1 from "@/public/demo/result-1.jpg";
import result2 from "@/public/demo/result-2.jpg";
import result3 from "@/public/demo/result-3.jpg";
import result4 from "@/public/demo/result-4.jpg";
import result5 from "@/public/demo/result-5.jpg";
import result6 from "@/public/demo/result-6.jpg";
import { Gloss } from "./gloss";
import { ArrowUpRight, Check, Pointer, Star } from "./icons";
import { PlayOnce } from "./play-once";
import { at } from "./timing";

const steps = [
  { at: 500, time: "0:04", text: "Searched Walmart for wireless headphones" },
  { at: 1900, time: "0:11", text: "Read 12 results" },
  { at: 3600, time: "0:38", text: "Opened 3 product pages" },
  { at: 5100, time: "0:52", text: "Compared battery life, call quality and reviews" },
];

const picks = [
  {
    name: "Over-ear noise-cancelling headphones",
    reason: "Longest battery of the three, clearest calls.",
    price: "$129.00",
    rating: "4.6",
    top: true,
    photo: result1,
  },
  {
    name: "On-ear wireless headphones",
    reason: "Lighter and cheaper. 40 hours per charge.",
    price: "$89.99",
    rating: "4.4",
    top: false,
    photo: result3,
  },
  {
    name: "Wireless earbuds with charging case",
    reason: "Best for calls on the move.",
    price: "$74.50",
    rating: "4.5",
    top: false,
    photo: result5,
  },
];

/**
 * The six search results, in grid order. The products are invented and their
 * pictures are generated: none of them is a real listing. The three the
 * pointer opens (first, third and fifth) are the three picks, in order.
 */
const results: StaticImageData[] = [
  result1,
  result2,
  result3,
  result4,
  result5,
  result6,
];

/** Which result tiles the pointer opens, and when (ms into the sequence). */
const visits: Record<number, number> = { 0: 2400, 2: 3500, 4: 4750 };

export function Demo() {
  return (
    <section id="demo" className="pb-20 pt-20 sm:pb-28 sm:pt-24 lg:pb-40 lg:pt-36">
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <h2 className="duet text-[clamp(1.9rem,4.9vw,4.25rem)]">
          <span className="duet-a">Chat on one side.</span>{" "}
          <span className="duet-b">A real browser on the other.</span>
        </h2>
        <p className="mt-7 max-w-[34rem] text-lg text-smoke">
          Nothing happens off screen. You see every search, every product page
          and every step, as the agent takes it.
        </p>

        {/* The example sits on a lit stage: the tube under it comes on as the run starts. */}
        <PlayOnce className="stage mt-12 lg:mt-16">
          <Gloss
            role="img"
            aria-label="Example run. On the left, the chat lists the agent's four steps and three recommended headphones with prices. On the right, a browser shows Walmart search results while the agent's pointer opens three of them."
            className="overflow-clip"
          >
            <div className="grid grid-cols-1 lg:h-[41rem] lg:grid-cols-[2fr_3fr]">
              {/* Chat */}
              <div className="order-2 flex min-h-0 min-w-0 flex-col border-t border-white/10 lg:order-1 lg:border-r lg:border-t-0">
                <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-5 text-[0.9375rem] leading-snug">
                  <p
                    data-seq
                    style={at(0)}
                    className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/10 px-4 py-3"
                  >
                    Wireless headphones under $150. Long battery, good for calls.
                  </p>

                  <ol className="space-y-2 border-l border-white/15 pl-4">
                    {steps.map((step) => (
                      <li
                        key={step.text}
                        data-seq
                        style={at(step.at)}
                        className="flex items-baseline gap-2.5 text-smoke"
                      >
                        <Check className="size-3.5 shrink-0 translate-y-0.5 text-neon" />
                        <span className="flex-1">{step.text}</span>
                        <span className="text-xs tabular-nums text-smoke/70">
                          {step.time}
                        </span>
                      </li>
                    ))}
                  </ol>

                  <p data-seq style={at(5700)} className="max-w-[92%]">
                    Three fit your budget. My top pick is the first: it has the
                    longest battery and the clearest calls.
                  </p>

                  <ul className="space-y-2.5">
                    {picks.map((pick, i) => (
                      <li
                        key={pick.name}
                        data-seq
                        style={at(6100 + i * 250)}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/45 p-2.5"
                      >
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-haze sm:size-14">
                          <Image
                            src={pick.photo}
                            alt=""
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          {pick.top ? (
                            <span className="mb-1 inline-block rounded-full border border-neon/80 px-2 py-px text-[0.6875rem] font-semibold text-neon">
                              Top pick
                            </span>
                          ) : null}
                          <span className="block font-semibold leading-tight sm:truncate">
                            {pick.name}
                          </span>
                          <span className="mt-0.5 hidden truncate text-[0.8125rem] text-smoke sm:block">
                            {pick.reason}
                          </span>
                          <span className="mt-1 flex items-center gap-1 text-[0.8125rem] text-smoke">
                            <Star className="size-3 text-hot" />
                            {pick.rating}
                            <span className="ml-2 hidden items-center gap-0.5 text-porcelain/80 sm:inline-flex">
                              View on Walmart
                              <ArrowUpRight className="size-3" />
                            </span>
                          </span>
                        </span>
                        <span className="tag shrink-0 pr-1.5 text-lg text-porcelain sm:text-xl">
                          {pick.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="m-4 mt-0 flex items-center justify-between rounded-full border border-white/10 bg-black/45 py-1.5 pl-5 pr-1.5 text-[0.9375rem] text-smoke/80">
                  Ask a follow-up
                  <span className="grid size-8 place-items-center rounded-full bg-porcelain text-ink">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </div>

              {/* Live browser */}
              <div className="order-1 flex aspect-[4/3] min-h-0 min-w-0 flex-col lg:order-2 lg:aspect-auto">
                <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                  <span className="flex min-w-0 flex-1 items-center gap-2.5 rounded-full bg-white/8 px-4 py-1.5 text-[0.8125rem] text-smoke">
                    <span className="pulse-dot size-1.5 shrink-0 rounded-full bg-neon" />
                    <span className="truncate">
                      walmart.com/search?q=wireless+headphones
                    </span>
                  </span>
                  <span className="hidden shrink-0 rounded-full border border-white/25 px-3.5 py-1 text-[0.8125rem] font-medium sm:inline">
                    Take control
                  </span>
                  <span className="shrink-0 rounded-full border border-neon/70 px-3.5 py-1 text-[0.8125rem] font-medium text-neon">
                    Stop
                  </span>
                </div>

                <div className="demo-results relative min-h-0 flex-1 bg-black/35">
                  <div className="grid h-full grid-cols-3 grid-rows-2 gap-2.5 p-3 sm:gap-4 sm:p-5">
                    {results.map((photo, i) => (
                      <div
                        key={i}
                        data-visit={i in visits ? "" : undefined}
                        style={i in visits ? at(visits[i]) : undefined}
                        className="demo-tile flex min-h-0 flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2 sm:rounded-2xl sm:p-3"
                      >
                        <span className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-haze">
                          <Image
                            src={photo}
                            alt=""
                            fill
                            sizes="(min-width: 64rem) 14rem, 30vw"
                            className="object-cover"
                          />
                        </span>
                        <span className="h-1.5 w-11/12 rounded-full bg-white/20 sm:h-2" />
                        <span className="hidden h-2 w-7/12 rounded-full bg-white/12 sm:block" />
                        <span className="h-2 w-5/12 rounded-full bg-porcelain/60 sm:h-2.5" />
                      </div>
                    ))}
                  </div>
                  <span className="demo-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-hot shadow-[0_0_24px_4px_rgb(255_74_28/0.6)]" />
                  <Pointer className="demo-cursor size-6 text-porcelain drop-shadow-[0_2px_6px_rgb(0_0_0/0.6)]" />
                </div>
              </div>
            </div>
            <span aria-hidden className="stage-rim ignites" style={at(250)} />
          </Gloss>

          <span aria-hidden className="tube stage-light" style={at(250)} />
          <span aria-hidden className="stage-pool ignites" style={at(250)} />
        </PlayOnce>

        <p className="mt-20 text-sm text-smoke/80">
          An example run. The products, their pictures and their prices are
          made up.
        </p>
      </div>
    </section>
  );
}

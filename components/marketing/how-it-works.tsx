import { PlayOnce } from "./play-once";
import { at } from "./timing";

const steps = [
  {
    title: "Ask in your own words",
    body: "Say what you need and what matters to you: a budget, a size, a must-have. Follow-up questions in the chat are free.",
  },
  {
    title: "Watch it work, or take over",
    body: "A real browser opens beside the chat and every search and click happens in view. Take control whenever you like, then hand it back.",
  },
  {
    title: "Get picks you can check",
    body: "Three to five recommendations, each with its price, its rating, the time the price was read and a link to the product on Walmart. Save the ones you like to a shopping list.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 lg:py-40">
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <h2 className="duet text-[clamp(1.9rem,4.9vw,4.25rem)]">
          <span className="duet-a">Three steps,</span>{" "}
          <span className="duet-b">and you see every one.</span>
        </h2>

        {/* One tube runs through the three steps and comes on from the left. */}
        <PlayOnce threshold={0.4} className="mt-16 lg:mt-24">
          <ol className="grid gap-16 md:grid-cols-3 md:gap-0">
            {steps.map((step, i) => (
              <li key={step.title} style={at(i * 380)}>
                <div aria-hidden className="flex items-center">
                  <span className="lens" />
                  <span
                    className={`tube flex-1 ${
                      i === steps.length - 1
                        ? "[mask-image:linear-gradient(90deg,#000_30%,transparent)]"
                        : ""
                    }`}
                  />
                </div>
                <span
                  aria-hidden
                  className="tag ignites mt-9 block text-[6.5rem] leading-none text-neon [--off:0.16] [text-shadow:0_0_26px_rgb(255_74_28/0.55)]"
                >
                  {i + 1}
                </span>
                <h3 className="subhead mt-6 text-2xl md:pr-10">{step.title}</h3>
                <p className="mt-3 max-w-[34ch] text-smoke md:pr-10">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </PlayOnce>
      </div>
    </section>
  );
}

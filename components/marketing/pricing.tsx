import { PRICING, formatPrice, siteConfig } from "@/lib/site";
import { WaitlistButton } from "./waitlist-button";

const lines = [
  {
    label: "To start",
    note: "Once, with no card",
    tasks: PRICING.freeTasks,
    price: "Free",
  },
  {
    label: "Monthly plan",
    note: "Tasks renew each month",
    tasks: PRICING.planTasks,
    price: formatPrice(PRICING.planPriceCents),
  },
  {
    label: "Task pack",
    note: "A one-time top-up",
    tasks: PRICING.packTasks,
    price: formatPrice(PRICING.packPriceCents),
  },
];

const pricesSet = lines.every((line) => line.price !== null);

export function Pricing() {
  return (
    <section id="pricing" className="overflow-x-clip py-20 sm:py-28 lg:py-40">
      <div className="mx-auto grid w-full max-w-[84rem] gap-20 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:px-12">
        <div>
          <h2 className="duet text-[clamp(1.9rem,4.4vw,3.75rem)]">
            <span className="duet-a">You pay for tasks,</span>{" "}
            <span className="duet-b">and only the ones that work.</span>
          </h2>
          <ul className="mt-9 max-w-[34rem] space-y-4 text-lg text-smoke">
            <li>A task is one request where the agent uses the browser.</li>
            <li>Follow-up questions in the chat are free.</li>
            <li>A task that fails isn&rsquo;t counted.</li>
          </ul>
          <WaitlistButton className="mt-10" />
        </div>

        {/* The one pale thing on the page: a paper receipt under a light. */}
        <div className="relative isolate mx-auto w-full max-w-[26rem]">
          <span
            aria-hidden
            className="absolute -inset-x-24 -inset-y-20 -z-10 bg-[radial-gradient(closest-side,rgb(244_239_233/0.16),transparent)]"
          />
          <div className="receipt -rotate-2 bg-porcelain px-7 py-10 text-ink drop-shadow-[0_40px_50px_rgb(0_0_0/0.9)] sm:px-9">
            <p className="tag text-center text-3xl">{siteConfig.name}</p>
            <p className="mt-1 text-center text-sm text-ink/65">
              What the beta includes
            </p>

            <dl className="mt-8 space-y-6 border-y-2 border-dashed border-ink/25 py-7">
              {lines.map((line) => (
                <div key={line.label}>
                  <div className="flex items-baseline gap-2">
                    <dt className="font-semibold">{line.label}</dt>
                    <span aria-hidden className="leader" />
                    <dd className="tag text-2xl">{line.tasks} tasks</dd>
                  </div>
                  <div className="mt-0.5 flex items-baseline justify-between gap-4 text-sm text-ink/65">
                    <span>{line.note}</span>
                    <span className={line.price ? "tag text-lg text-ink" : undefined}>
                      {line.price ?? "Price to be set"}
                    </span>
                  </div>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-center text-sm text-ink/65">
              {pricesSet
                ? "Cancel any time from your billing page."
                : "Prices are announced before the beta opens."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

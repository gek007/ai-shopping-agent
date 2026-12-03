import { siteConfig } from "@/lib/site";
import { Gloss } from "./gloss";
import { Check } from "./icons";
import { PlayOnce } from "./play-once";

const today = [
  "Searches Walmart.com and reads the product pages for you",
  "Compares price, ratings, reviews and specs",
  "Recommends three to five options and says why",
  "Builds a shopping list of links that open on your own Walmart",
];

const next = [
  "Adding to your cart and checking out, through Walmart’s Agent Gateway",
  "Every order waits for your confirmation, under a spending cap you set",
];

export function TodayAndNext() {
  return (
    <section className="py-20 sm:py-28 lg:py-40">
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <h2 className="duet text-[clamp(1.9rem,4.9vw,4.25rem)]">
          <span className="duet-a">Research today.</span>{" "}
          <span className="duet-b">Checkout when Walmart allows it.</span>
        </h2>
        <p className="mt-7 max-w-[36rem] text-lg text-smoke">
          {siteConfig.name} does the looking and comparing. Buying stays with
          you: every pick links to Walmart, where you check out yourself.
        </p>

        {/* Two signs. The one that works is lit; the planned one is not yet. */}
        <PlayOnce className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-[1.3fr_1fr]">
          <Gloss className="px-7 pb-10 pt-12 sm:px-10 sm:pt-14">
            <span aria-hidden className="tube sign-tube" />
            <span aria-hidden className="sign-wash ignites" />
            <h3 className="subhead text-2xl sm:text-[1.75rem]">Works today</h3>
            <ul className="mt-7 space-y-4 text-lg">
              {today.map((item) => (
                <li key={item} className="flex gap-3.5">
                  <Check className="mt-1.5 size-4 shrink-0 text-neon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Gloss>

          <Gloss className="px-7 pb-10 pt-12 sm:px-10 sm:pt-14">
            <span aria-hidden className="tube tube-off sign-tube" />
            <h3 className="subhead text-2xl text-smoke sm:text-[1.75rem]">
              Planned, not available yet
            </h3>
            <ul className="mt-7 space-y-4 text-lg text-smoke">
              {next.map((item) => (
                <li key={item} className="flex gap-3.5">
                  <span className="mt-[0.8em] h-px w-4 shrink-0 bg-smoke/60" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-smoke/80">
              This depends on Walmart granting access, so there is no date.
            </p>
          </Gloss>
        </PlayOnce>
      </div>
    </section>
  );
}

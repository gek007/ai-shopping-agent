import { PRICING } from "@/lib/site";
import picture from "@/public/scenes/closing.jpg";
import { Scene } from "./scene";
import { WaitlistButton } from "./waitlist-button";

export function ClosingCta() {
  return (
    <Scene picture={picture} side="right" focus="64% 34%">
      <div className="lg:w-[56%]">
        <h2 className="duet text-[clamp(2.6rem,6.2vw,5.75rem)]">
          <span className="duet-a">Next time,</span>{" "}
          <span className="duet-b">let it do the looking.</span>
        </h2>
        <p className="mt-8 max-w-[32rem] text-lg text-porcelain/85">
          The beta is invite-only. Join the waitlist and your first{" "}
          {PRICING.freeTasks} tasks are free, with no card.
        </p>
        <WaitlistButton className="mt-9" />
      </div>
    </Scene>
  );
}

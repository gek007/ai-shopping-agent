import { Accordion, type AccordionEntry } from "@/components/ui-sdk/accordion";
import { siteConfig } from "@/lib/site";

const items: AccordionEntry[] = [
  {
    value: "allowed",
    label: "Is this allowed?",
    content: (
      <>
        <p>
          Walmart publishes rules for shopping agents, and {siteConfig.name} is
          built around them. The agent identifies itself as automated, uses no
          stealth techniques, never solves CAPTCHAs and leaves time between
          page loads.
        </p>
        <p>
          If Walmart asks for a human check, the agent stops and tells you.
        </p>
      </>
    ),
  },
  {
    value: "stores",
    label: "Which stores does it work with?",
    content: (
      <p>
        Walmart.com only. Most large retailers don&rsquo;t allow shopping
        agents. Walmart publishes rules for them, so that is where we started.
      </p>
    ),
  },
  {
    value: "buy",
    label: "Can it buy things for me?",
    content: (
      <>
        <p>
          Not today. The agent never signs in to your Walmart account, opens a
          cart or checks out. You get links, and you buy on Walmart yourself.
        </p>
        <p>
          Cart and checkout are planned through Walmart&rsquo;s Agent Gateway.
          When they arrive, every order will wait for your confirmation.
        </p>
      </>
    ),
  },
  {
    value: "stored",
    label: "What do you store?",
    content: (
      <>
        <p>
          Your conversations and shopping lists, until you delete them, and a
          log of the agent&rsquo;s steps. Screenshots of those steps are
          deleted after 30 days.
        </p>
        <p>
          We never have your Walmart login. Payments run through Stripe, so
          card details don&rsquo;t reach us. You can delete your account and
          everything in it from settings.
        </p>
      </>
    ),
  },
  {
    value: "task",
    label: "What counts as a task?",
    content: (
      <p>
        One request where the agent uses the browser. Follow-up questions in
        the chat are free, and a task that fails isn&rsquo;t counted.
      </p>
    ),
  },
  {
    value: "invite",
    label: "How do I get in?",
    content: (
      <p>
        The beta is invite-only. Join the waitlist and we&rsquo;ll email you an
        invite as places open.
      </p>
    ),
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28 lg:py-40">
      <div className="mx-auto grid w-full max-w-[84rem] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:px-12">
        <h2 className="duet self-start text-[clamp(1.9rem,3.4vw,3.05rem)] lg:sticky lg:top-28">
          <span className="duet-a">Fair questions,</span>{" "}
          <span className="duet-b">straight answers.</span>
        </h2>
        <Accordion items={items} defaultValue={["allowed"]} />
      </div>
    </section>
  );
}

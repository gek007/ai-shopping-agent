import picture from "@/public/scenes/rules.jpg";
import { Scene } from "./scene";

const rules = [
  {
    title: "It says what it is",
    body: "The agent identifies itself to Walmart as an automated agent.",
  },
  {
    title: "No disguises",
    body: "No stealth mode, no CAPTCHA solving, no pretending to be a person.",
  },
  {
    title: "It stops when asked",
    body: "If Walmart asks for a human check, it stops and tells you. That task isn’t counted.",
  },
  {
    title: "Your account stays yours",
    body: "It never signs in to your Walmart account, opens a cart or checks out.",
  },
];

export function Rules() {
  return (
    <Scene picture={picture} side="left" focus="26% 38%">
      <div className="lg:ml-auto lg:w-[46%]">
        <h2 className="duet text-[clamp(1.9rem,4.4vw,3.75rem)]">
          <span className="duet-a">The rules</span>{" "}
          <span className="duet-b">the agent keeps.</span>
        </h2>
        <dl className="mt-10 grid gap-7 sm:grid-cols-2 sm:gap-x-12 lg:mt-12 lg:grid-cols-1">
          {rules.map((rule) => (
            <div key={rule.title} className="rule">
              <dt className="subhead text-xl">{rule.title}</dt>
              <dd className="mt-1.5 max-w-[40ch] text-smoke">{rule.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Scene>
  );
}

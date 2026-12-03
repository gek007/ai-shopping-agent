import Link from "next/link";
import { ArrowUpRight } from "./icons";

/** The page's one call to action. It always says and does the same thing. */
export function WaitlistButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/waitlist"
      className={`group inline-flex items-center gap-4 rounded-full bg-porcelain py-1.5 pl-6 pr-1.5 font-semibold text-ink transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgb(255_200_162/0.7),0_14px_50px_-10px_rgb(255_74_28/0.85)] ${className}`}
    >
      Join the waitlist
      <span className="grid size-10 place-items-center rounded-full bg-neon text-ink transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="size-5" />
      </span>
    </Link>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/marketing/icons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join the waitlist",
  robots: { index: false },
};

/**
 * Placeholder. Clerk's waitlist form replaces the body of this page once
 * sign-in is set up (plan Tasks 3 and 15).
 */
export default function WaitlistPage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-5 py-24 sm:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2.5 text-[1.0625rem] font-bold tracking-tight [font-stretch:116%]"
      >
        <Mark className="size-[1.375rem]" />
        {siteConfig.name}
      </Link>
      <h1 className="duet mt-12 text-4xl sm:text-5xl">
        <span className="duet-a">The waitlist</span>{" "}
        <span className="duet-b">isn&rsquo;t open yet.</span>
      </h1>
      <p className="mt-5 text-lg text-smoke">
        The sign-up form will be on this page as soon as invites are ready to
        go out. Nothing has been collected from you.
      </p>
      <Link
        href="/"
        className="mt-10 self-start rounded-full border border-porcelain/35 px-5 py-2.5 font-medium transition-colors hover:border-porcelain hover:bg-porcelain hover:text-ink"
      >
        Back to the home page
      </Link>
    </main>
  );
}

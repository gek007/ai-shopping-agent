import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Mark } from "./icons";

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

/** A glass bar that floats over the page and stays with it. */
export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="nav-glass pointer-events-auto mx-auto flex h-14 w-full max-w-[68rem] items-center justify-between gap-4 rounded-full pl-5 pr-2">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[1.0625rem] font-bold tracking-tight text-porcelain [font-stretch:116%]"
        >
          <Mark className="size-[1.375rem]" />
          {siteConfig.name}
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1">
          <ul className="mr-2 hidden items-center text-[0.9375rem] text-porcelain/75 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-4 py-2 transition-colors hover:bg-white/8 hover:text-porcelain"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/waitlist"
            className="rounded-full bg-porcelain px-4 py-2 text-[0.9375rem] font-semibold text-ink transition-shadow duration-300 hover:shadow-[0_8px_30px_-6px_rgb(255_74_28/0.9)]"
          >
            Join the waitlist
          </Link>
        </nav>
      </div>
    </header>
  );
}

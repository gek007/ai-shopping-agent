import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Mark } from "./icons";

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/waitlist", label: "Join the waitlist" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex w-full max-w-[84rem] flex-col gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:px-12">
        <div className="max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[1.0625rem] font-bold tracking-tight [font-stretch:116%]"
          >
            <Mark className="size-[1.375rem]" />
            {siteConfig.name}
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-smoke">
            {siteConfig.name} is an independent service. It is not affiliated
            with or endorsed by Walmart.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem] text-porcelain/75">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-porcelain"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

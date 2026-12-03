import {
  Accordion as AccordionRoot,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
import type { ReactNode } from "react";

/**
 * Styled wrapper around UI SDK's Accordion. Files in this folder are the only
 * ones that import @ui-sdk/*. The panel's height animation lives in
 * app/globals.css under [data-slot="accordion-panel"].
 */
export type AccordionEntry = {
  value: string;
  label: string;
  content: ReactNode;
};

export function Accordion({
  items,
  defaultValue,
}: {
  items: AccordionEntry[];
  defaultValue?: string[];
}) {
  // hiddenUntilFound keeps closed answers in the page, so search engines and
  // the browser’s Find command can read them.
  return (
    <AccordionRoot
      defaultValue={defaultValue}
      hiddenUntilFound
      className="border-t border-white/15"
    >
      {items.map((item) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          className="border-b border-white/15"
        >
          <AccordionHeader>
            <AccordionTrigger className="subhead group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-lg text-porcelain/85 transition-colors hover:text-porcelain data-open:text-porcelain sm:text-[1.375rem]">
              {item.label}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
                className="size-5 shrink-0 text-smoke transition-[rotate,color,filter] duration-300 group-hover:text-hot group-data-open:rotate-45 group-data-open:text-neon group-data-open:drop-shadow-[0_0_8px_rgb(255_74_28/0.9)]"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            <div className="max-w-[62ch] space-y-3 pb-7 text-smoke">
              {item.content}
            </div>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </AccordionRoot>
  );
}

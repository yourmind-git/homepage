"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/content/types";

export function FaqAccordion({
  items,
  defaultOpen = 0,
}: {
  items: FaqItem[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className="flex w-full flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div
            key={item.question}
            className={`rounded-[18px] bg-white px-5 py-5 transition-[box-shadow,border-color] duration-300 md:px-7 md:py-6 ${
              isOpen ? "border border-transparent shadow-card" : "border border-line"
            }`}
          >
            <button
              type="button"
              className="flex w-full cursor-pointer items-center gap-4 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span className="flex-1 font-heading text-[18px] font-semibold leading-[1.3] text-ink md:text-[21px]">
                {item.question}
              </span>
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-[18px] font-heading text-[22px] text-ink transition-colors duration-300 ${
                  isOpen ? "bg-amber-soft" : "bg-[#f2f0eb]"
                }`}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pt-3 text-[16px] leading-[1.5] text-muted transition-opacity duration-300 md:text-[18px] ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                  aria-hidden={!isOpen}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

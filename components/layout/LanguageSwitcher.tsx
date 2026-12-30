"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { switchLocalePath } from "@/lib/i18n";

const labels: Record<Locale, string> = {
  en: "English",
  sv: "Svenska",
};

export function LanguageSwitcher({
  locale,
  pathname,
  menuLabel,
}: {
  locale: Locale;
  pathname: string;
  menuLabel: string;
}) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-2 font-heading text-[14px] text-ink md:text-[15px]"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="listbox"
        aria-label={menuLabel}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{labels[locale]}</span>
        <span aria-hidden="true" className={`text-[11px] transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>
      {open ? (
        <ul
          id={menuId}
          role="listbox"
          aria-label={menuLabel}
          className="absolute right-0 z-50 mt-2 min-w-[148px] overflow-hidden rounded-[14px] border border-line bg-white py-1 shadow-card"
        >
          {(["en", "sv"] as const).map((option) => {
            const selected = option === locale;
            return (
              <li key={option} role="option" aria-selected={selected}>
                <Link
                  href={switchLocalePath(pathname, option)}
                  className={`flex px-4 py-2.5 text-[15px] ${
                    selected ? "bg-paper font-medium text-ink" : "text-muted hover:bg-paper hover:text-ink"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {labels[option]}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

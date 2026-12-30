"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";

export function NotFoundLocale({
  english,
  swedish,
}: {
  english: ReactNode;
  swedish: ReactNode;
}) {
  const locale = localeFromPath(usePathname());
  return locale === "sv" ? swedish : english;
}

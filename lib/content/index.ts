import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { sv } from "./sv";
import type { SiteContent } from "./types";

export function getContent(locale: Locale): SiteContent {
  return locale === "sv" ? sv : en;
}

export type { SiteContent };

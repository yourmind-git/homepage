import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { FaqPage } from "@/components/pages/FaqPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("sv", "faq", "/faq");

export default function Page() {
  return (
    <SiteShell locale="sv" page="faq">
      <FaqPage locale="sv" />
    </SiteShell>
  );
}

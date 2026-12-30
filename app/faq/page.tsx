import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { FaqPage } from "@/components/pages/FaqPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("en", "faq", "/faq");

export default function Page() {
  return (
    <SiteShell locale="en" page="faq">
      <FaqPage locale="en" />
    </SiteShell>
  );
}

import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { OffersPage } from "@/components/pages/OffersPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("en", "offers", "/offers");

export default function Page() {
  return (
    <SiteShell locale="en" page="offers">
      <OffersPage locale="en" />
    </SiteShell>
  );
}

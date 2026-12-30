import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { OffersPage } from "@/components/pages/OffersPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("sv", "offers", "/offers");

export default function Page() {
  return (
    <SiteShell locale="sv" page="offers">
      <OffersPage locale="sv" />
    </SiteShell>
  );
}

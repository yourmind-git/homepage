import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ApproachPage } from "@/components/pages/ApproachPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("en", "approach", "/approach");

export default function Page() {
  return (
    <SiteShell locale="en" page="approach">
      <ApproachPage locale="en" />
    </SiteShell>
  );
}

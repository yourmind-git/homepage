import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ResultsPage } from "@/components/pages/ResultsPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("en", "results", "/results");

export default function Page() {
  return (
    <SiteShell locale="en" page="results">
      <ResultsPage locale="en" />
    </SiteShell>
  );
}

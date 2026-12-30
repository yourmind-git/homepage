import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HomePage } from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("en", "home", "/");

export default function Page() {
  return (
    <SiteShell locale="en" page="home">
      <HomePage locale="en" />
    </SiteShell>
  );
}

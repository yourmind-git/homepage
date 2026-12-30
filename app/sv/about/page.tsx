import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { AboutPage } from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("sv", "about", "/about");

export default function Page() {
  return (
    <SiteShell locale="sv" page="about">
      <AboutPage locale="sv" />
    </SiteShell>
  );
}

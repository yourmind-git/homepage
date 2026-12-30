import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactPage } from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("sv", "contact", "/contact");

export default function Page() {
  return (
    <SiteShell locale="sv" page="contact">
      <ContactPage locale="sv" />
    </SiteShell>
  );
}

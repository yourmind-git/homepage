import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactPage } from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("en", "contact", "/contact");

export default function Page() {
  return (
    <SiteShell locale="en" page="contact">
      <ContactPage locale="en" />
    </SiteShell>
  );
}

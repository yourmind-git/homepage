import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageJsonLd } from "@/lib/seo/jsonld";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { StickyCallBar } from "./StickyCallBar";

export function SiteShell({
  locale,
  page,
  children,
}: {
  locale: Locale;
  page?: string;
  children: ReactNode;
}) {
  return (
    <>
      {page ? <JsonLd data={pageJsonLd(locale, page)} /> : null}
      <Header />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <Footer locale={locale} />
      <StickyCallBar />
    </>
  );
}

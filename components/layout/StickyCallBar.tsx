"use client";

import { usePathname } from "next/navigation";
import { getContent } from "@/lib/content";
import { localeFromPath, withLocale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { Button } from "@/components/ui/Button";

export function StickyCallBar() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const t = getContent(locale);

  if (pathname.endsWith("/contact")) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-white px-5 py-3 shadow-[0_-4px_16px_#14080f1f] lg:hidden">
      <Button href={withLocale(locale, routes.contact)} className="w-full">
        {t.nav.cta}
      </Button>
    </div>
  );
}

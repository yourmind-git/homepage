"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getContent } from "@/lib/content";
import { localeFromPath, withLocale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export function Header() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const t = getContent(locale);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: withLocale(locale, routes.offers), label: t.nav.offers },
    { href: withLocale(locale, routes.results), label: t.nav.results },
    { href: withLocale(locale, routes.approach), label: t.nav.approach },
    { href: withLocale(locale, routes.about), label: t.nav.about },
    { href: withLocale(locale, routes.faq), label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-stone bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 lg:h-[100px] lg:px-[120px] lg:py-5">
        <Link href={withLocale(locale, "/")} className="font-heading text-[24px] font-medium text-ink md:text-[28px]">
          {t.brand}
        </Link>
        <nav className="hidden items-center gap-6 lg:flex xl:gap-9">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-[17px] text-ink">
              {link.label}
            </Link>
          ))}
          <LanguageSwitcher locale={locale} pathname={pathname} menuLabel={t.nav.languageMenu} />
          <Button href={withLocale(locale, routes.contact)}>{t.nav.cta}</Button>
        </nav>
        <div className="flex items-center lg:hidden">
          <LanguageSwitcher locale={locale} pathname={pathname} menuLabel={t.nav.languageMenu} />
          <button
            type="button"
            className="flex size-12 items-center justify-center"
            aria-expanded={open}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <img src="/icons/close.svg" alt="" width={24} height={24} />
            ) : (
              <img src="/icons/menu.svg" alt="" width={24} height={24} />
            )}
          </button>
        </div>
      </div>
      {open ? (
        <div className="fixed inset-x-0 top-16 z-50 h-[calc(100dvh-4rem)] bg-white px-5 py-4 lg:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex h-[68px] items-center font-heading text-[28px] text-ink"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={withLocale(locale, routes.contact)}
              className="flex h-[68px] items-center font-heading text-[28px] text-ink"
            >
              {t.nav.cta}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

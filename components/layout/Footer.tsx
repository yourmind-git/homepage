import Link from "next/link";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { withLocale } from "@/lib/i18n";
import { CopyrightNotice } from "./CopyrightNotice";

export function Footer({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <footer className="bg-plum pb-28 pt-12 text-white lg:pb-12 lg:pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 md:px-10 lg:px-[120px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col gap-3 md:col-span-1">
            <p className="font-heading text-[30px] font-medium">{t.brand}</p>
            <p className="max-w-[300px] text-[16px] leading-[1.5]">{t.footer.blurb}</p>
          </div>
          <FooterCol title={t.footer.services} links={t.footer.serviceLinks} locale={locale} />
          <FooterCol title={t.footer.cases} links={t.footer.caseLinks} locale={locale} />
          <FooterCol title={t.footer.company} links={t.footer.companyLinks} locale={locale} localized={false} />
          <div className="flex flex-col gap-3">
            <p className="font-heading text-[13px] uppercase tracking-[0.18em] text-amber">{t.footer.contact}</p>
            <a href={`mailto:${t.footer.email}`} className="text-[16px]">
              {t.footer.email}
            </a>
            <p className="text-[16px]">{t.footer.address}</p>
            <p className="text-[16px]">{t.footer.org}</p>
          </div>
        </div>
        <p className="text-[14px]">
          <CopyrightNotice template={t.footer.copyright} />
        </p>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
  locale,
  localized = true,
}: {
  title: string;
  links: { label: string; href: string }[];
  locale: Locale;
  localized?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-heading text-[13px] uppercase tracking-[0.18em] text-amber">{title}</p>
      {links.map((link) => (
        <Link
          key={link.label}
          href={localized ? withLocale(locale, link.href) : link.href}
          className="text-[16px] text-white"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

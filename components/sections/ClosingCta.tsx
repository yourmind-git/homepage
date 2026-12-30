import Image from "next/image";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { withLocale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { Button } from "@/components/ui/Button";

export function ClosingCta({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <section className="bg-paper pb-16 pt-8 md:pb-[120px] md:pt-[112px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-[120px]">
        <div className="relative overflow-hidden rounded-[34px] bg-plum px-6 pb-12 pt-40 text-center md:px-[72px] md:pb-20 md:pt-[330px]">
          <Image
            src="/images/film-cover.jpg"
            alt=""
            fill
            sizes="(max-width: 1440px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,11,30,0.05)_0%,rgba(43,11,30,0.45)_38%,rgba(43,11,30,0.88)_62%,rgba(43,11,30,0.97)_100%)]" />
          <div className="relative z-10 flex flex-col items-center gap-6">
            <span className="h-[5px] w-14 rounded-[3px] bg-amber" />
            <h2 className="font-heading text-[32px] font-bold tracking-[-0.03em] text-white md:text-[64px]">
              {t.closing.title}
            </h2>
            <p className="max-w-[760px] text-[18px] leading-[1.5] text-white md:text-[22px]">
              {t.closing.body}
            </p>
            <Button href={withLocale(locale, routes.contact)}>{t.closing.cta}</Button>
            <p className="text-[16px] text-white md:text-[18px]">
              {t.closing.emailPrefix}{" "}
              <a href="mailto:David.n@yourmind.se" className="underline">
                David.n@yourmind.se
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

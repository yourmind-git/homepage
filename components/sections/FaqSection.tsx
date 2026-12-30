import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { FaqItem } from "@/lib/content/types";
import { withLocale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export function FaqSection({
  locale,
  pill,
  title,
  body,
  items,
  tone = "stone",
  showCallout = true,
}: {
  locale: Locale;
  pill?: string;
  title?: string;
  body?: string;
  items?: FaqItem[];
  tone?: "stone" | "white";
  showCallout?: boolean;
}) {
  const t = getContent(locale);

  return (
    <section className={`${tone === "white" ? "bg-white" : "bg-stone"} py-16 md:py-[112px]`}>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 lg:flex-row lg:gap-16 md:px-10 lg:px-[120px]">
        <div className="flex w-full flex-col gap-6 lg:w-[400px] lg:shrink-0">
          <Pill label={pill ?? t.faqHome.pill} />
          <h2 className="font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-ink md:text-[52px]">
            {title ?? t.faqHome.title}
          </h2>
          <p className="text-[17px] leading-[1.5] text-muted md:text-[19px]">{body ?? t.faqHome.body}</p>
          {showCallout !== false ? (
            <div className="flex flex-col gap-3 rounded-[22px] bg-plum p-7">
              <h3 className="font-heading text-[20px] font-semibold text-white md:text-[22px]">
                {t.faqHome.calloutTitle}
              </h3>
              <p className="text-[16px] leading-[1.5] text-[#dbd1d6] md:text-[17px]">{t.faqHome.calloutBody}</p>
              <Button href={withLocale(locale, routes.contact)} variant="accent" className="w-fit">
                {t.faqHome.calloutCta}
              </Button>
              <p className="text-[15px] leading-[1.4] text-[#dbd1d6]">{t.faqHome.orEmail}</p>
            </div>
          ) : null}
        </div>
        <FaqAccordion items={items ?? t.faqHome.items} />
      </div>
    </section>
  );
}

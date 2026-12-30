import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { withLocale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function StarterOffers({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <section id="offers" className="bg-white py-16 md:py-[112px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
        <SectionHeading pill={t.starter.pill} title={t.starter.title} body={t.starter.body} />
        <div className="grid gap-5 pt-6 md:grid-cols-2 xl:grid-cols-3">
          {t.starter.cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col gap-4 rounded-[22px] bg-white p-6 shadow-card md:p-9"
            >
              <div className="flex size-14 items-center justify-center rounded-full bg-cyan">
                <img src={card.icon} alt="" width={card.iconWidth} height={card.iconHeight} />
              </div>
              <p className="font-heading text-[13px] uppercase tracking-[0.12em] text-muted md:text-[14px]">
                {card.eyebrow}
              </p>
              <h3 className="font-heading text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-ink md:text-[30px]">
                {card.title}
              </h3>
              <p className="text-[17px] leading-[1.5] text-muted md:text-[19px]">{card.body}</p>
              <div className="h-px w-full bg-stone" />
              <Meta label={t.starter.youGet} value={card.youGet} />
              <Meta label={t.starter.time} value={card.time} />
              <Meta label={card.extraLabel} value={card.extra} />
              <Link
                href={withLocale(locale, card.href)}
                className="font-heading text-[17px] font-medium text-ink"
              >
                {card.cta}
              </Link>
            </article>
          ))}
        </div>
        <p className="max-w-[1100px] text-[16px] leading-[1.5] text-muted md:text-[18px]">{t.starter.note}</p>
      </div>
    </section>
  );
}

export function Services({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <section id="services" className="bg-paper py-16 md:py-[112px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
        <SectionHeading pill={t.services.pill} title={t.services.title} body={t.services.body} />
        <div className="grid gap-5 pt-6 md:grid-cols-2 xl:grid-cols-3">
          {t.services.cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col gap-4 rounded-[22px] bg-white p-6 shadow-card md:p-9"
            >
              <div className="relative h-[180px] overflow-hidden rounded-[14px] md:h-[220px]">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover"
                />
              </div>
              <div className="flex size-14 items-center justify-center rounded-full bg-cyan">
                <img src={card.icon} alt="" width={card.iconWidth} height={card.iconHeight} />
              </div>
              <p className="font-heading text-[13px] uppercase tracking-[0.12em] text-muted md:text-[14px]">
                {card.eyebrow}
              </p>
              <h3 className="font-heading text-[24px] font-bold tracking-[-0.02em] text-ink md:text-[30px]">
                {card.title}
              </h3>
              <p className="text-[17px] leading-[1.5] text-muted md:text-[19px]">{card.body}</p>
              <div className="h-px w-full bg-stone" />
              <Meta label={t.services.youGet} value={card.youGet} />
              <Meta label={t.services.time} value={card.time} />
              <Meta label={card.extraLabel} value={card.extra} />
              <Link
                href={withLocale(locale, card.href)}
                className="font-heading text-[17px] font-medium text-ink"
              >
                {card.cta}
              </Link>
            </article>
          ))}
        </div>
        <p className="max-w-[1100px] text-[16px] leading-[1.5] text-muted md:text-[18px]">{t.services.note}</p>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="font-heading text-[13px] uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className="text-[16px] leading-[1.45] text-ink md:text-[17px]">{value}</p>
    </div>
  );
}

import Image from "next/image";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { Pill } from "@/components/ui/Pill";

export function AboutPanel({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <section className="bg-paper py-10 md:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-[120px]">
        <div className="flex flex-col gap-8 overflow-hidden rounded-[34px] bg-plum p-6 lg:flex-row lg:items-stretch lg:gap-12 lg:p-12">
          <div className="relative mx-auto aspect-[320/380] w-[220px] overflow-hidden rounded-[22px] bg-[#5a5a5a] md:mx-0 md:h-[380px] md:w-[320px] md:shrink-0">
            <Image
              src="/images/david-nayeem.jpg"
              alt={t.aboutPanel.photoAlt}
              fill
              sizes="320px"
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-1 flex-col gap-5">
            <Pill label={t.aboutPanel.pill} />
            <h2 className="font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-white md:text-[48px]">
              {t.aboutPanel.title}
            </h2>
            <p className="text-[18px] leading-[1.5] text-white md:text-[20px]">{t.aboutPanel.body}</p>
            <div className="grid gap-4 pt-2 md:grid-cols-3">
              {t.aboutPanel.points.map((point) => (
                <article
                  key={point.title}
                  className="rounded-[22px] border-[1.5px] border-white px-5 py-[18px] text-white"
                >
                  <h3 className="font-heading text-[16px] md:text-[18px]">{point.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.4] md:text-[16px]">{point.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

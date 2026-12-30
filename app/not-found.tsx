import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { NotFoundLocale } from "@/components/layout/NotFoundLocale";
import { withLocale } from "@/lib/i18n";

function NotFoundContent({
  title,
  body,
  back,
  href,
}: {
  title: string;
  body: string;
  back: string;
  href: string;
}) {
  return (
    <section className="bg-paper px-5 py-24 md:px-10 lg:px-[120px]">
      <h1 className="font-heading text-[40px] font-bold text-ink">{title}</h1>
      <p className="mt-4 text-[18px] text-muted">{body}</p>
      <Link href={href} className="mt-8 inline-flex font-heading text-[18px] text-ink">
        {back}
      </Link>
    </section>
  );
}

export default function NotFound() {
  return (
    <NotFoundLocale
      english={
        <SiteShell locale="en">
          <NotFoundContent
            title="Page not found"
            body="The page you are looking for is not available."
            back="Back to homepage →"
            href={withLocale("en", "/")}
          />
        </SiteShell>
      }
      swedish={
        <SiteShell locale="sv">
          <NotFoundContent
            title="Sidan hittades inte"
            body="Sidan du letar efter finns inte."
            back="Tillbaka till startsidan →"
            href={withLocale("sv", "/")}
          />
        </SiteShell>
      }
    />
  );
}

import { Pill } from "./Pill";
import { Container } from "./Container";

export function PageHeader({
  pill,
  title,
  body,
}: {
  pill: string;
  title: string;
  body: string;
}) {
  return (
    <section className="bg-paper pb-16 pt-12 md:pb-24 md:pt-[112px]">
      <Container className="flex flex-col gap-6">
        <Pill label={pill} />
        <h1 className="max-w-[1000px] font-heading text-[36px] font-bold leading-[1.05] tracking-[-0.03em] text-ink md:text-[64px]">
          {title}
        </h1>
        <p className="max-w-[760px] text-[18px] leading-[1.5] text-muted md:text-[21px]">
          {body}
        </p>
      </Container>
    </section>
  );
}

import { Pill } from "./Pill";

export function SectionHeading({
  pill,
  title,
  body,
  light = false,
}: {
  pill?: string;
  title: string;
  body?: string;
  light?: boolean;
}) {
  return (
    <div className="flex max-w-[1100px] flex-col gap-6">
      {pill ? <Pill label={pill} /> : null}
      <h2
        className={`font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[52px] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={`max-w-[820px] text-[18px] leading-[1.5] md:text-[22px] ${
            light ? "text-white" : "text-muted"
          }`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}

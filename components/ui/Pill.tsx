export function Pill({ label }: { label: string }) {
  return (
    <span className="inline-flex w-fit max-w-full shrink-0 self-start items-center justify-center rounded-full bg-amber px-4 py-2 text-center font-heading text-[12px] uppercase leading-[1.3] tracking-[0.12em] text-ink md:px-5 md:text-[16px] md:tracking-[0.18em]">
      {label}
    </span>
  );
}

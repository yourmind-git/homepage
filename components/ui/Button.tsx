import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "accent";

const styles: Record<Variant, string> = {
  primary:
    "bg-plum text-amber hover:bg-[#3a1229]",
  secondary:
    "border-[1.5px] border-ink bg-white text-ink hover:bg-paper",
  accent:
    "bg-amber-soft text-plum hover:bg-amber",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-[52px] items-center justify-center rounded-[14px] px-7 py-4 font-heading text-[16px] md:text-[18px] ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

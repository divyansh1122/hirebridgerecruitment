import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "outline-light" | "text";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-out-soft)] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-blue text-white shadow-[0_1px_0_rgb(255_255_255/0.2)_inset,0_8px_20px_-8px_rgb(66_99_235/0.7)] hover:bg-blue-600 active:translate-y-px",
  secondary:
    "bg-white text-navy ring-1 ring-line-strong ring-inset hover:ring-navy/40 hover:bg-white active:translate-y-px",
  light: "bg-white text-navy hover:bg-sky-50 active:translate-y-px",
  "outline-light":
    "text-white ring-1 ring-inset ring-white/30 hover:ring-white/70 hover:bg-white/5 active:translate-y-px",
  text: "text-blue hover:text-blue-600 underline-offset-4 hover:underline px-0!",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.95rem] rounded-[var(--radius-control)]",
  lg: "h-13 px-6 text-base rounded-[12px]",
};

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
}

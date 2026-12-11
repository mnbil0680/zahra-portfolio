import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[length:var(--stroke)] border-ink px-6 font-display text-[1.0625rem] font-semibold " +
  "transition-[transform,background-color,box-shadow] duration-[var(--dur-fast)] ease-out " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.96] active:shadow-press disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-crimson text-cream hover:bg-ruby",
  secondary: "bg-wall text-ink hover:bg-wall-deep",
  ghost: "bg-transparent text-ink hover:bg-wall-deep",
} as const;

type Props = {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
};

export function Button({ href, onClick, type = "button", variant = "primary", className, children }: Props) {
  const classes = cn(base, variants[variant], className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

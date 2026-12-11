"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

type Props = { href: string; label: string; className?: string; onNavigate?: () => void };

/**
 * Nav link with the painted squiggle underline (A16). Current page is marked
 * with `aria-current="page"` and the squiggle stays drawn.
 */
export function NavLink({ href, label, className, onNavigate }: Props) {
  const pathname = usePathname();
  const isCurrent = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "relative inline-block font-display font-medium text-ink",
        className
      )}
    >
      {label}
      <svg
        aria-hidden
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-1.5 h-2.5 w-full"
      >
        <path
          className="squiggle-path"
          d="M2 6 q10 -6 20 0 t20 0 t20 0 t20 0 t16 0"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={100}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </Link>
  );
}

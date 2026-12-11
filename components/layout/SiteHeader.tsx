"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NavLink } from "@/components/ui/NavLink";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-16 bg-wall/95 md:h-[72px]",
        "transition-[border-color] duration-[var(--dur-base)] ease-out",
        scrolled ? "border-b-[length:var(--stroke)] border-ink" : "border-b-[length:var(--stroke)] border-transparent"
      )}
    >
      <div className="page-shell flex h-full items-center justify-between gap-6">
        <Link href="/" className="group inline-flex items-baseline gap-2 font-display text-[1.5rem] font-semibold text-ink">
          <span>{site.artistName}</span>
          <svg aria-hidden viewBox="0 0 48 48" className="h-5 w-5 translate-y-0.5 text-ink" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <path d="M14 24c0-6 8-6 10 0s10 6 10 0-10-6-10 0-10 6-10 0Z" />
          </svg>
          <span className="sr-only">— home</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
          {site.nav.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} className="text-[1.125rem]" />
          ))}
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}

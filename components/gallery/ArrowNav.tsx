"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Arrow-key navigation between works (ignored while typing or in a dialog). */
export function ArrowNav({
  prev,
  next,
  dir,
}: {
  prev: string;
  next: string;
  dir: "rtl" | "ltr";
}) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true'], dialog")) return;
      // In RTL "next" is the painting on the left.
      const prevKey = dir === "rtl" ? "ArrowRight" : "ArrowLeft";
      const nextKey = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      if (e.key === prevKey) router.push(prev);
      if (e.key === nextKey) router.push(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router, dir]);

  return null;
}

import { cn } from "@/lib/cn";

/** 4 / 8 / 12 columns with dense flow — the patchwork wall. */
export function PatchworkGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-4 gap-4 [grid-auto-flow:dense] md:grid-cols-8 md:gap-6 lg:grid-cols-12",
        className
      )}
    >
      {children}
    </div>
  );
}

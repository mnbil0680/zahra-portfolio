import { cn } from "@/lib/cn";

/** Server component: pure CSS fan of flat bands (Rays). */
export function RayBurst({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <div aria-hidden className={cn("ray-burst", className)} style={style} />;
}

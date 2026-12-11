import { LoadingMark } from "@/components/ui/LoadingMark";

export default function Loading() {
  return (
    <div
      className="fade-in-delayed grid min-h-[60svh] place-items-center"
      role="status"
      aria-live="polite"
    >
      <LoadingMark />
      <span className="sr-only">Loading</span>
    </div>
  );
}

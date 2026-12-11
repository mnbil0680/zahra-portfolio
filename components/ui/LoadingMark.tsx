export function LoadingMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`loading-mark ${className}`}
      width="96"
      height="48"
      viewBox="0 0 96 48"
      fill="none"
      aria-hidden
    >
      <path
        d="M24 24c0-8 6-14 14-14 14 0 20 28 34 28 8 0 14-6 14-14s-6-14-14-14c-14 0-20 28-34 28-8 0-14-6-14-14Z"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={100}
      />
    </svg>
  );
}

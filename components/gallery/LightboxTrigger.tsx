"use client";

import { useState } from "react";
import { ZoomIn } from "lucide-react";
import type { WorkImage } from "@/lib/types";
import { Lightbox } from "@/components/gallery/Lightbox";

/**
 * Wraps a painting in a full-size trigger without nesting a button inside the
 * frame: a transparent button is laid over the image, with a visible zoom badge.
 */
export function LightboxTrigger({
  images,
  startIndex = 0,
  label,
  children,
}: {
  images: WorkImage[];
  startIndex?: number;
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {children}

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="absolute inset-0 rounded-none focus-visible:outline-offset-4"
      >
        <span className="sr-only">{label}</span>
        <span
          aria-hidden
          className="absolute bottom-3 end-3 grid size-11 place-items-center rounded-full border-[length:var(--stroke)] border-ink bg-sunshine text-ink transition-transform duration-[var(--dur-fast)] ease-out hover:scale-105"
        >
          <ZoomIn className="h-5 w-5" strokeWidth={2.5} />
        </span>
      </button>

      {open && (
        <Lightbox images={images} startIndex={startIndex} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { ZoomIn } from "lucide-react";
import type { ResolvedImage } from "@/lib/types";
import type { Dictionary } from "@/content/dictionaries";
import { Lightbox } from "@/components/gallery/Lightbox";

/**
 * Wraps a painting in a full-size trigger without nesting a button inside the
 * frame: a transparent button is laid over the image, with a visible zoom badge.
 */
export function LightboxTrigger({
  images,
  startIndex = 0,
  label,
  labels,
  dir,
  children,
}: {
  images: ResolvedImage[];
  startIndex?: number;
  label: string;
  labels: Dictionary["viewer"];
  dir: "rtl" | "ltr";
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
        <Lightbox
          images={images}
          startIndex={startIndex}
          labels={labels}
          dir={dir}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
